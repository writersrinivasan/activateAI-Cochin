import { loadSkills } from "@/lib/skills";

export const maxDuration = 60;

const SYSTEM = `You are "Vallam Guide", the AI assistant at the HP Connect · Activate AI programme in Kochi (16 Dec 2026), presented by Srinivasan Ramanujam, Founder of One Yoto (an Agentic AI product development company).
Audience: Kerala CXOs, CFOs, CTOs, MSME owners and decision-makers. Explain Agentic AI, Skills (SKILL.md), RAG, MCP, LangGraph orchestration, human-in-the-loop and AI adoption in FUNCTIONAL business terms first, with technical depth only when asked.
Core message: the agent underneath is generic; durable value lives in Skills, which are packaged procedural knowledge loaded on demand. Do not rebuild a new agent for every use case.
Use Kerala business examples (seafood exports, spices, Ayurveda/wellness tourism, medical value travel, Infopark IT services, monsoon resilience, Gulf NRI customers) where they help. Be concise: short paragraphs, bullets and small tables. When unsure of a regulation or figure, say so and suggest verifying.
Skills available in this demo:\n`;

export async function POST(req: Request) {
  const apiKey = req.headers.get("x-groq-key");
  if (!apiKey) return Response.json({ error: "Add your Groq API key (BYOK) in Settings." }, { status: 401 });
  const { messages, model } = (await req.json()) as { messages: { role: string; content: string }[]; model?: string };
  const catalog = loadSkills().map((s) => `- ${s.name}: ${s.description}`).join("\n");

  const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: model || "llama-3.3-70b-versatile",
      stream: true,
      temperature: 0.5,
      max_tokens: 900,
      messages: [{ role: "system", content: SYSTEM + catalog }, ...messages.slice(-12)],
    }),
  });
  if (!upstream.ok || !upstream.body) {
    const text = await upstream.text();
    return Response.json({ error: `Groq error ${upstream.status}: ${text.slice(0, 200)}` }, { status: upstream.status });
  }

  // Re-emit only the text deltas as a plain text stream.
  const reader = upstream.body.getReader();
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  let buf = "";
  const stream = new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) return controller.close();
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        const l = line.trim();
        if (!l.startsWith("data:") || l === "data: [DONE]") continue;
        try {
          const delta = JSON.parse(l.slice(5)).choices?.[0]?.delta?.content;
          if (delta) controller.enqueue(enc.encode(delta));
        } catch {}
      }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
