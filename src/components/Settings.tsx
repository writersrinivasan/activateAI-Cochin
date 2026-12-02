"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { KeyRound, X, ShieldCheck, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

type Ctx = {
  apiKey: string;
  model: string;
  setApiKey: (k: string) => void;
  setModel: (m: string) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
};
const SettingsCtx = createContext<Ctx | null>(null);
export const useSettings = () => useContext(SettingsCtx)!;

const DEFAULT_MODEL = "llama-3.3-70b-versatile";

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [apiKey, setKeyState] = useState("");
  const [model, setModelState] = useState(DEFAULT_MODEL);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage once
    setKeyState(localStorage.getItem("vallam.groqKey") ?? "");
    setModelState(localStorage.getItem("vallam.model") ?? DEFAULT_MODEL);
  }, []);

  const setApiKey = (k: string) => {
    setKeyState(k);
    if (k) localStorage.setItem("vallam.groqKey", k);
    else localStorage.removeItem("vallam.groqKey");
  };
  const setModel = (m: string) => {
    setModelState(m);
    localStorage.setItem("vallam.model", m);
  };

  return (
    <SettingsCtx.Provider value={{ apiKey, model, setApiKey, setModel, open, setOpen }}>
      {children}
      {open && <SettingsModal />}
    </SettingsCtx.Provider>
  );
}

function SettingsModal() {
  const { apiKey, model, setApiKey, setModel, setOpen } = useSettings();
  const [draft, setDraft] = useState(apiKey);
  const [models, setModels] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "checking" | "ok" | "bad">("idle");
  const [msg, setMsg] = useState("");

  const verify = async () => {
    setStatus("checking");
    const r = await fetch("/api/models", { method: "POST", headers: { "x-groq-key": draft.trim() } });
    const j = await r.json();
    if (r.ok) {
      setModels(j.models);
      setStatus("ok");
      setApiKey(draft.trim());
      if (!j.models.includes(model) && j.models.length) setModel(j.models.find((m: string) => m.includes("70b")) ?? j.models[0]);
    } else {
      setStatus("bad");
      setMsg(j.error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div className="card w-full max-w-lg p-6 rise" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-50 text-gold"><KeyRound size={20} /></span>
            <div>
              <h3 className="font-display text-lg font-extrabold">Bring Your Own Key: Groq</h3>
              <p className="text-sm text-ink-2">Powers the AI Assistant and the live agent&apos;s reasoning.</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-cream"><X size={18} /></button>
        </div>

        <label className="mt-5 block text-sm font-semibold">Groq API key</label>
        <input
          type="password"
          value={draft}
          onChange={(e) => { setDraft(e.target.value); setStatus("idle"); }}
          placeholder="gsk_…"
          className="mt-1 w-full rounded-xl border border-line bg-cream px-3 py-2.5 font-mono text-sm outline-none focus:border-indigo"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button onClick={verify} disabled={!draft.trim() || status === "checking"} className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">
            {status === "checking" ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />} Verify & save
          </button>
          {apiKey && (
            <button onClick={() => { setApiKey(""); setDraft(""); setModels([]); setStatus("idle"); }} className="rounded-xl border border-line px-4 py-2 text-sm font-semibold hover:bg-theyyam-50">
              Remove key
            </button>
          )}
          {status === "ok" && <span className="inline-flex items-center gap-1 text-sm font-semibold text-leaf"><CheckCircle2 size={16} /> Key works</span>}
          {status === "bad" && <span className="inline-flex items-center gap-1 text-sm font-semibold text-theyyam"><AlertTriangle size={16} /> {msg}</span>}
        </div>

        <label className="mt-5 block text-sm font-semibold">Model</label>
        {models.length ? (
          <select value={model} onChange={(e) => setModel(e.target.value)} className="mt-1 w-full rounded-xl border border-line bg-cream px-3 py-2.5 text-sm">
            {models.map((m) => <option key={m}>{m}</option>)}
          </select>
        ) : (
          <input value={model} onChange={(e) => setModel(e.target.value)} className="mt-1 w-full rounded-xl border border-line bg-cream px-3 py-2.5 font-mono text-sm" />
        )}

        <div className="mt-5 rounded-xl bg-teal-50 p-3 text-xs leading-relaxed text-ink-2">
          <b className="text-teal">How BYOK works here:</b> the key stays in <i>this browser&apos;s</i> localStorage. It is sent only with your own requests to this app&apos;s server, which forwards it to Groq and never stores or logs it. No key? The agent still runs end-to-end in <b>offline demo mode</b>, with real LangGraph, real Skills, RAG and MCP, and a template composer in place of the LLM.
        </div>
      </div>
    </div>
  );
}
