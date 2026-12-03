import { loadSkills } from "@/lib/skills";

export const maxDuration = 60;

const SYSTEM = `You are "Vallam Guide", the AI assistant at the HP Connect · Activate AI programme in Kochi (16 Dec 2026), presented by Srinivasan Ramanujam, Founder of One Yoto (an Agentic AI product development company).
Audience: Kerala CXOs, CFOs, CTOs, MSME owners and decision-makers. Explain Agentic AI, Skills (SKILL.md), RAG, MCP, LangGraph orchestration, human-in-the-loop and AI adoption in FUNCTIONAL business terms first, with technical depth only when asked.
Core message: the agent underneath is generic; durable value lives in Skills, which are packaged procedural knowledge loaded on demand. Do not rebuild a new agent for every use case.
Use Kerala business examples (seafood exports, spices, Ayurveda/wellness tourism, medical value travel, Infopark IT services, monsoon resilience, Gulf NRI customers) where they help. Be concise: short paragraphs, bullets and small tables. When unsure of a regulation or figure, say so and suggest verifying.
Skills available in this demo:\n`;

/** Reasoning models (gpt-oss, qwen3, deepseek-r1) "think" before answering; keep that short and hidden. */
const isReasoning = (m: string) => /gpt-oss|qwen3|deepseek-r1|reasoning/i.test(m);
const reasoningParams = (m: string) =>
  /gpt-oss/i.test(m) ? { reasoning_effort: "low", include_reasoning: false } : isReasoning(m) ? { reasoning_format: "hidden" } : {};

export async function POST(req: Request) {
  const apiKey = req.headers.get("x-groq-key");
  if (!apiKey) return Response.json({ error: "Add your Groq API key (BYOK) in Settings." }, { status: 401 });
  const { messages, model: requested } = (await req.json()) as { messages: { role: string; content: string }[]; model?: string };
  const model = requested || "llama-3.3-70b-versatile";
  const catalog = loadSkills().map((s) => `- ${s.name}: ${s.description}`).join("\n");

  const call = (extra: object) =>
    fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(55_000),
      body: JSON.stringify({
        model,
        stream: true,
        temperature: 0.5,
        max_tokens: isReasoning(model) ? 4096 : 1500,
        ...extra,
        messages: [{ role: "system", content: SYSTEM + catalog }, ...messages.slice(-12)],
      }),
    });

  let upstream: Response;
  try {
    upstream = await call(reasoningParams(model));
    // If Groq rejects the reasoning parameters for this model, retry plainly.
    if (upstream.status === 400 && Object.keys(reasoningParams(model)).length) upstream = await call({});
  } catch (e) {
    return Response.json({ error: `Could not reach Groq: ${(e as Error).message}` }, { status: 502 });
  }
  if (!upstream.ok || !upstream.body) {
    const text = await upstream.text();
    let msg = text.slice(0, 220);
    try { msg = JSON.parse(text).error?.message ?? msg; } catch {}
    return Response.json({ error: `Groq error ${upstream.status}: ${msg}` }, { status: upstream.status });
  }

  // Re-emit only the visible answer text as a plain text stream; surface errors and empty answers.
  const reader = upstream.body.getReader();
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  let buf = "";
  let sent = 0;
  let finish = "";
  const stream = new ReadableStream({
    async pull(controller) {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) {
            if (!sent)
              controller.enqueue(enc.encode(finish === "length"
                ? `⚠️ The model **${model}** used its whole budget thinking and gave no answer. Open **Groq key set** and pick \`llama-3.3-70b-versatile\` (recommended for live sessions).`
                : `⚠️ The model **${model}** returned an empty answer. Try again, or switch to \`llama-3.3-70b-versatile\` in settings.`));
            return controller.close();
          }
          buf += dec.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() ?? "";
          let pushed = false;
          for (const line of lines) {
            const l = line.trim();
            if (!l.startsWith("data:") || l === "data: [DONE]") continue;
            try {
              const j = JSON.parse(l.slice(5));
              if (j.error) { controller.enqueue(enc.encode(`⚠️ Groq: ${j.error.message ?? "stream error"}`)); sent++; pushed = true; continue; }
              const ch = j.choices?.[0];
              if (ch?.finish_reason) finish = ch.finish_reason;
              const delta = ch?.delta?.content;
              if (delta) { controller.enqueue(enc.encode(delta)); sent += delta.length; pushed = true; }
            } catch {}
          }
          if (pushed) return;
        }
      } catch (e) {
        controller.enqueue(enc.encode(sent ? "" : `⚠️ Connection to Groq dropped: ${(e as Error).message}`));
        controller.close();
      }
    },
    cancel() { reader.cancel(); },
  });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
