/** BYOK helper: validates the key and lists the chat models it can use. */
export async function POST(req: Request) {
  const apiKey = req.headers.get("x-groq-key");
  if (!apiKey) return Response.json({ error: "No key" }, { status: 400 });
  const r = await fetch("https://api.groq.com/openai/v1/models", { headers: { Authorization: `Bearer ${apiKey}` } });
  if (!r.ok) return Response.json({ error: `Key rejected by Groq (${r.status})` }, { status: r.status });
  const j = (await r.json()) as { data: { id: string; active?: boolean }[] };
  const models = j.data
    .filter((m) => m.active !== false && !/whisper|tts|guard|orpheus|playai/i.test(m.id))
    .map((m) => m.id)
    .sort();
  return Response.json({ models });
}
