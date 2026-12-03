"use client";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MessageCircle, X, Send, Loader2, KeyRound, Sparkles } from "lucide-react";
import { useSettings } from "./Settings";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "Explain Skills vs agents to my board in 5 bullets",
  "How would a Kochi hospital use RAG + MCP safely?",
  "What's the first Skill an MSME should write?",
  "Is LangGraph needed if we have Skills?",
];

export function Assistant() {
  const { apiKey, model, setOpen: openSettings } = useSettings();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Braces matter: newer Chrome returns a Promise from scrollIntoView, and an effect must return nothing or a cleanup.
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    const history = [...msgs, { role: "user" as const, content: text }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const replace = (content: string) => setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content }]);
    try {
      // Don't send earlier error notices back to the model.
      const clean = history.filter((m) => m.content.trim() && !m.content.startsWith("⚠️"));
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json", "x-groq-key": apiKey },
        body: JSON.stringify({ messages: clean, model }),
        signal: AbortSignal.timeout(60_000),
      });
      if (!r.ok) {
        const j = await r.json().catch(() => ({ error: r.statusText }));
        replace(`⚠️ ${j.error}`);
      } else {
        const reader = r.body!.getReader();
        const dec = new TextDecoder();
        let acc = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += dec.decode(value, { stream: true });
          if (acc) replace(acc);
        }
        if (!acc.trim()) replace("⚠️ No answer came back. Please try again, or pick `llama-3.3-70b-versatile` in settings.");
      }
    } catch (e) {
      const err = e as Error;
      replace(err.name === "TimeoutError"
        ? "⚠️ Groq took longer than 60 seconds. Try again, or switch to `llama-3.3-70b-versatile` (fastest for live sessions)."
        : `⚠️ ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo to-magenta px-5 py-3.5 font-bold text-white shadow-xl shadow-indigo/30 transition hover:scale-105">
        {open ? <X size={20} /> : <MessageCircle size={20} />} {open ? "Close" : "Ask Vallam Guide"}
      </button>
      {open && (
        <div className="rise fixed bottom-24 right-5 z-40 flex h-[min(620px,75vh)] w-[min(420px,calc(100vw-40px))] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-2xl">
          <div className="bg-gradient-to-r from-indigo to-magenta px-5 py-4 text-white">
            <div className="flex items-center gap-2"><Sparkles size={18} /><b className="font-display text-lg">Vallam Guide</b></div>
            <p className="text-xs opacity-85">AI assistant · Groq BYOK · {apiKey ? model : "no key yet"}</p>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-cream p-4">
            {!apiKey && (
              <div className="rounded-2xl bg-gold-50 p-4 text-sm">
                <p className="font-bold">Add your Groq API key to chat.</p>
                <p className="mt-1 text-ink-2">It stays in your browser. Get one free at console.groq.com.</p>
                <button onClick={() => openSettings(true)} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-white"><KeyRound size={13} /> Add key</button>
              </div>
            )}
            {!msgs.length && apiKey && (
              <div className="space-y-2">
                <p className="text-sm text-ink-2">Ask anything about Agentic AI, Skills, RAG, MCP or adoption for your business.</p>
                {STARTERS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="block w-full rounded-xl border border-line bg-white px-3 py-2 text-left text-sm font-medium hover:border-indigo">{s}</button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : ""}`}>
                <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] ${m.role === "user" ? "bg-indigo text-white" : "bg-white ring-1 ring-line"}`}>
                  {m.role === "assistant" ? (
                    m.content ? <div className="md"><ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown></div> : <Loader2 size={16} className="animate-spin text-ink-2" />
                  ) : m.content}
                </div>
              </div>
            ))}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-line p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} disabled={!apiKey} placeholder={apiKey ? "Type your question…" : "Add a Groq key first"} className="flex-1 rounded-xl bg-cream px-3 py-2 text-sm outline-none disabled:opacity-50" />
            <button disabled={!apiKey || busy || !input.trim()} className="grid h-10 w-10 place-items-center rounded-xl bg-indigo text-white disabled:opacity-40">{busy ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}</button>
          </form>
        </div>
      )}
    </>
  );
}
