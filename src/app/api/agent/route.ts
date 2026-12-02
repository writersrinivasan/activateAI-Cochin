import { Command } from "@langchain/langgraph";
import { buildGraph } from "@/lib/agent/graph";

export const maxDuration = 60;

type Body = {
  query?: string;
  persona?: string;
  threadId: string;
  model?: string;
  resume?: { action: "approve" | "revise"; note?: string };
};

/**
 * Streams LangGraph node updates as NDJSON so the UI can light up each node as it runs.
 * BYOK: the Groq key arrives per request in a header and is never stored or logged on the server.
 */
export async function POST(req: Request) {
  const body = (await req.json()) as Body;
  const apiKey = req.headers.get("x-groq-key") || undefined;
  const graph = buildGraph({ apiKey, model: body.model });
  const config = { configurable: { thread_id: body.threadId }, streamMode: "updates" as const };

  const input = body.resume
    ? (new Command({ resume: body.resume }) as unknown as { query: string; persona: string })
    : { query: body.query ?? "", persona: body.persona ?? "" };

  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (o: unknown) => controller.enqueue(enc.encode(JSON.stringify(o) + "\n"));
      try {
        for await (const chunk of await graph.stream(input, config)) {
          for (const [node, update] of Object.entries(chunk as Record<string, unknown>)) {
            if (node === "__interrupt__") {
              const intr = (update as { value: unknown }[])[0];
              send({ type: "interrupt", value: intr?.value });
            } else {
              send({ type: "update", node, update });
            }
          }
        }
        send({ type: "end" });
      } catch (e) {
        send({ type: "error", message: (e as Error).message });
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
}
