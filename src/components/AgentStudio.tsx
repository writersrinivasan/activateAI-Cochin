"use client";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Play, Loader2, Fish, Leaf, Flower2, HeartPulse, Cpu, Wallet, CloudRain, HelpCircle, CheckCircle2, RotateCcw, UserCheck, ChevronRight, Zap, WifiOff } from "lucide-react";
import { useSettings } from "./Settings";

type Trace = { node: string; title: string; detail?: string; level?: string; data?: unknown; tokens?: number };

const SCENARIOS = [
  { icon: Fish, persona: "CFO, seafood processing unit, Aroor", q: "We have an order for 2 reefer containers of frozen vannamei shrimp to a buyer in the EU. Can we ship next week, and what is the cash-flow impact?", c: "text-indigo bg-indigo-50" },
  { icon: Leaf, persona: "Cardamom planter, Idukki", q: "Should I sell my cardamom at this week's e-auction or hold for a better price?", c: "text-leaf bg-leaf-50" },
  { icon: Flower2, persona: "MD, Ayurveda resort, Kumarakom", q: "Design a Karkidakam monsoon Ayurveda package for Gulf NRI families to lift our July–August occupancy.", c: "text-magenta bg-magenta-50" },
  { icon: HeartPulse, persona: "CEO, multi-speciality hospital, Kochi", q: "Prepare a treatment estimate and travel pack for a knee replacement patient coming from Oman with one attendant.", c: "text-theyyam bg-theyyam-50" },
  { icon: Cpu, persona: "CTO, IT services company, Infopark", q: "We received an RFP from a German logistics client for a React and Python platform. Should we bid, and with what team?", c: "text-teal bg-teal-50" },
  { icon: Wallet, persona: "Owner, MSME manufacturer, Kalamassery", q: "Who owes us money? Show overdue receivables, what we owe this month including GST, and draft reminders.", c: "text-[#9a7410] bg-gold-50" },
  { icon: CloudRain, persona: "COO, warehouse near Aluva", q: "Build a monsoon flood continuity plan for our Aluva warehouse near the Periyar.", c: "text-indigo bg-indigo-50" },
  { icon: HelpCircle, persona: "Anyone", q: "Write a wedding speech for my cousin.", c: "text-ink-2 bg-cream" },
];

const NODES = [
  { id: "discover", t: "Discover Skills", s: "Level 1", x: 90, y: 40 },
  { id: "load_skill", t: "Load SKILL.md", s: "Level 2", x: 90, y: 110 },
  { id: "retrieve", t: "RAG retrieve", s: "Level 3", x: 45, y: 180 },
  { id: "mcp_tools", t: "MCP tools", s: "connectors", x: 135, y: 180 },
  { id: "compose", t: "Compose", s: "LLM / Groq", x: 90, y: 250 },
  { id: "validate", t: "Validate", s: "deterministic", x: 90, y: 320 },
  { id: "human_review", t: "Human review", s: "HITL interrupt", x: 45, y: 390 },
  { id: "finalize", t: "Deliver", s: "END", x: 135, y: 390 },
];
const EDGES: [string, string][] = [["discover", "load_skill"], ["load_skill", "retrieve"], ["load_skill", "mcp_tools"], ["retrieve", "compose"], ["mcp_tools", "compose"], ["compose", "validate"], ["validate", "human_review"], ["validate", "finalize"], ["human_review", "finalize"]];

const LEVEL_STYLE: Record<string, string> = {
  L1: "bg-indigo text-white", L2: "bg-theyyam text-white", RAG: "bg-magenta text-white", MCP: "bg-gold text-ink",
  LLM: "bg-teal text-white", CHECK: "bg-leaf text-white", HITL: "bg-ink text-white", DONE: "bg-leaf text-white",
};

export function AgentStudio() {
  const { apiKey, model, setOpen } = useSettings();
  const [scenario, setScenario] = useState(0);
  const [query, setQuery] = useState(SCENARIOS[0].q);
  const [running, setRunning] = useState(false);
  const [trace, setTrace] = useState<Trace[]>([]);
  const [done, setDone] = useState<Record<string, number>>({});
  const [active, setActive] = useState<string[]>([]);
  const [answer, setAnswer] = useState("");
  const [pending, setPending] = useState<{ draft: string; approver: string; reason: string } | null>(null);
  const [note, setNote] = useState("");
  const [mode, setMode] = useState<string>("");
  const [error, setError] = useState("");
  const thread = useRef("");

  const next = (node: string, upd: Record<string, unknown>): string[] => {
    switch (node) {
      case "discover": return (upd.selected as string[])?.length ? ["load_skill"] : ["finalize"];
      case "load_skill": return ["retrieve", "mcp_tools"];
      case "retrieve": case "mcp_tools": return ["compose"];
      case "compose": return ["validate"];
      case "validate": return upd.valid ? [] : ["compose"];
      case "human_review": return upd.review === "revise" ? ["compose"] : ["finalize"];
      default: return [];
    }
  };

  const consume = async (body: object) => {
    setRunning(true);
    setError("");
    const res = await fetch("/api/agent", {
      method: "POST",
      headers: { "content-type": "application/json", ...(apiKey ? { "x-groq-key": apiKey } : {}) },
      body: JSON.stringify({ ...body, threadId: thread.current, model }),
    });
    const reader = res.body!.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let pendingParallel = new Set<string>();
    for (;;) {
      const { done: d, value } = await reader.read();
      if (d) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.trim()) continue;
        const ev = JSON.parse(line);
        if (ev.type === "update") {
          if (ev.node === "no_skill") ev.node = "finalize";
          const u = ev.update ?? {};
          if (u.trace) setTrace((t) => [...t, ...u.trace]);
          if (u.mode) setMode(u.mode);
          if (u.final) setAnswer(u.final);
          if (u.draft) setAnswer(u.draft);
          setDone((m) => ({ ...m, [ev.node]: (m[ev.node] ?? 0) + 1 }));
          let nx = next(ev.node, u);
          if (ev.node === "load_skill") pendingParallel = new Set(["retrieve", "mcp_tools"]);
          if (ev.node === "retrieve" || ev.node === "mcp_tools") {
            pendingParallel.delete(ev.node);
            nx = pendingParallel.size ? [...pendingParallel] : ["compose"];
          }
          setActive(nx);
        } else if (ev.type === "interrupt") {
          setPending(ev.value);
          setActive(["human_review"]);
        } else if (ev.type === "end") {
          setRunning(false);
        } else if (ev.type === "error") {
          setError(ev.message);
          setRunning(false);
        }
      }
    }
    setRunning(false);
  };

  const run = () => {
    thread.current = `t-${Date.now()}`;
    setTrace([]); setDone({}); setActive(["discover"]); setAnswer(""); setPending(null); setMode(""); setNote("");
    consume({ query, persona: SCENARIOS[scenario].persona });
  };

  const resume = (action: "approve" | "revise") => {
    setPending(null);
    setActive(["human_review"]);
    consume({ resume: { action, note: action === "revise" ? note || "Make it more conservative and add one more risk." : undefined } });
    setNote("");
  };

  const discover = trace.find((t) => t.node === "discover");
  const dd = (discover?.data ?? {}) as { picked?: string[]; catalogTokens?: number; wouldCostIfAllLoaded?: number };

  return (
    <section id="studio" className="section bg-gradient-to-b from-white to-cream">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-indigo">05 · Live agent studio · LangGraph + Skills + RAG + MCP</p>
        <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          One agent. <span className="text-indigo">Watch it pick the right Skill.</span>
        </h2>
        <p className="mt-3 max-w-3xl text-lg text-ink-2">Pick a Kerala business, or type your own question. The same graph runs every time; only the Skill it loads changes.</p>

        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {SCENARIOS.map((s, k) => (
            <button key={k} onClick={() => { setScenario(k); setQuery(s.q); }} className={`flex items-start gap-3 rounded-2xl border p-3 text-left transition ${scenario === k ? "border-indigo bg-white shadow-md ring-2 ring-indigo/20" : "border-line bg-white/70 hover:bg-white"}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${s.c}`}><s.icon size={18} /></span>
              <span><b className="block text-[13px] leading-tight">{s.persona}</b><span className="line-clamp-2 text-[12px] text-ink-2">{s.q}</span></span>
            </button>
          ))}
        </div>

        <div className="card mt-4 flex flex-col gap-3 p-3 md:flex-row md:items-center">
          <textarea value={query} onChange={(e) => setQuery(e.target.value)} rows={2} className="flex-1 resize-none rounded-xl bg-cream px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-indigo/30" />
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${apiKey ? "bg-leaf-50 text-leaf" : "bg-gold-50 text-[#9a7410]"}`}>
              {apiKey ? <><Zap size={13} /> Groq · {model}</> : <><WifiOff size={13} /> Offline demo</>}
            </span>
            {!apiKey && <button onClick={() => setOpen(true)} className="text-xs font-bold text-indigo underline">Add key</button>}
            <button onClick={run} disabled={running || !query.trim()} className="inline-flex items-center gap-2 rounded-xl bg-indigo px-5 py-3 font-bold text-white shadow-lg shadow-indigo/30 disabled:opacity-50">
              {running ? <Loader2 size={18} className="animate-spin" /> : <Play size={18} />} Run agent
            </button>
          </div>
        </div>

        {/* KPI strip */}
        {trace.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5">
            <Kpi l="Skill(s) chosen" v={dd.picked?.length ? String(dd.picked.length) : "0"} sub={dd.picked?.join(", ") || "none matched"} />
            <Kpi l="Level-1 catalog tokens" v={dd.catalogTokens?.toLocaleString() ?? "-"} sub={`vs ${dd.wouldCostIfAllLoaded?.toLocaleString() ?? "-"} if all loaded`} />
            <Kpi l="RAG chunks" v={String((trace.find((t) => t.node === "retrieve")?.data as unknown[] | undefined)?.length ?? 0)} sub="from references/" />
            <Kpi l="MCP calls" v={String(trace.filter((t) => t.level === "MCP").length)} sub="simulated servers" />
            <Kpi l="Engine" v={mode === "groq" ? "Groq" : mode ? "Offline" : "…"} sub={`${done.compose ?? 0} compose pass(es)`} />
          </div>
        )}

        <div className="mt-4 grid gap-4 lg:grid-cols-[260px_1fr_1.1fr]">
          {/* Graph */}
          <div className="card p-4">
            <p className="eyebrow text-indigo">LangGraph state graph</p>
            <svg viewBox="0 0 180 420" className="mt-2 w-full">
              <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#9aa3b5" /></marker></defs>
              {EDGES.map(([a, b]) => {
                const A = NODES.find((n) => n.id === a)!, B = NODES.find((n) => n.id === b)!;
                const lit = done[a] && (done[b] || active.includes(b));
                return <line key={a + b} x1={A.x} y1={A.y + 17} x2={B.x} y2={B.y - 19} stroke={lit ? "#3b3fd8" : "#d8d2c2"} strokeWidth={lit ? 2 : 1.4} markerEnd="url(#arr)" className={active.includes(b) && running ? "flow" : ""} />;
              })}
              <path d="M132 318 C 174 300, 174 272, 132 254" fill="none" stroke={done.compose > 1 ? "#e0452b" : "#ecd9d4"} strokeDasharray="4 3" strokeWidth={1.5} markerEnd="url(#arr)" />
              <text x={158} y={289} fontSize="8" fill="#e0452b">retry</text>
              {NODES.map((n) => {
                const isA = active.includes(n.id) && (running || n.id === "human_review");
                const isD = !!done[n.id];
                return (
                  <g key={n.id}>
                    <rect x={n.x - 42} y={n.y - 17} width={84} height={34} rx={10} fill={isA ? "#3b3fd8" : isD ? "#e8e9ff" : "#fff"} stroke={isA ? "#3b3fd8" : isD ? "#3b3fd8" : "#d8d2c2"} strokeWidth={1.4} />
                    <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isA ? "#fff" : "#0f1b2d"}>{n.t}</text>
                    <text x={n.x} y={n.y + 10} textAnchor="middle" fontSize="7.5" fill={isA ? "#dfe0ff" : "#6b7280"}>{n.s}{done[n.id] > 1 ? ` ×${done[n.id]}` : ""}</text>
                    {isD && !isA && <circle cx={n.x + 36} cy={n.y - 15} r={5} fill="#2e9e4f" />}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Trace */}
          <div className="card flex max-h-[640px] flex-col p-4">
            <p className="eyebrow text-magenta">Execution trace</p>
            <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
              {!trace.length && <Empty />}
              {trace.map((t, k) => <TraceRow key={k} t={t} />)}
              {running && <div className="flex items-center gap-2 text-sm text-ink-2"><Loader2 size={14} className="animate-spin" /> working…</div>}
            </div>
          </div>

          {/* Answer + HITL */}
          <div className="space-y-4">
            {pending && (
              <div className="card rise border-2 border-gold p-5">
                <div className="flex items-center gap-2"><UserCheck className="text-gold" /><h3 className="font-display text-lg font-extrabold">Human-in-the-loop: maker-checker</h3></div>
                <p className="mt-1 text-sm text-ink-2">{pending.reason} Approver: <b className="text-ink">{pending.approver}</b>. The graph is <b>paused at a checkpoint</b>; nothing has been sent.</p>
                <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Revision note (optional), e.g. add forward FX cover" className="mt-3 w-full rounded-xl border border-line bg-cream px-3 py-2 text-sm" />
                <div className="mt-3 flex gap-2">
                  <button onClick={() => resume("approve")} className="inline-flex items-center gap-1.5 rounded-xl bg-leaf px-4 py-2 text-sm font-bold text-white"><CheckCircle2 size={16} /> Approve</button>
                  <button onClick={() => resume("revise")} className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-bold ring-1 ring-line"><RotateCcw size={16} /> Request revision</button>
                </div>
              </div>
            )}
            <div className="card min-h-[300px] p-5">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-teal">{pending ? "Draft awaiting approval" : done.finalize ? "Delivered answer" : "Answer"}</p>
                {done.finalize ? <span className="inline-flex items-center gap-1 rounded-full bg-leaf-50 px-2 py-0.5 text-xs font-bold text-leaf"><CheckCircle2 size={13} /> final</span> : null}
              </div>
              {error && <p className="mt-3 rounded-lg bg-theyyam-50 p-3 text-sm text-theyyam">{error}</p>}
              {answer ? (
                <div className="md mt-2 text-[14px]"><ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown></div>
              ) : (
                <p className="mt-6 text-sm text-ink-2">The answer appears here, structured exactly as the Skill’s <b>Output format</b> demands.</p>
              )}
            </div>
            <p className="text-[11px] text-ink-2">All MCP data is <b>sample data</b> for training. Regulatory notes are summaries; verify before business use.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Kpi({ l, v, sub }: { l: string; v: string; sub: string }) {
  return (
    <div className="card rise p-3">
      <div className="text-[11px] font-semibold text-ink-2">{l}</div>
      <div className="font-display text-2xl font-extrabold">{v}</div>
      <div className="truncate text-[11px] text-ink-2" title={sub}>{sub}</div>
    </div>
  );
}

function TraceRow({ t }: { t: Trace }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rise rounded-xl border border-line bg-white p-3">
      <button onClick={() => setOpen(!open)} className="flex w-full items-start gap-2 text-left">
        <span className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${LEVEL_STYLE[t.level ?? ""] ?? "bg-cream"}`}>{t.level}</span>
        <span className="flex-1">
          <b className="block text-[13px] leading-snug">{t.title}</b>
          {t.detail && <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-2">{t.detail}</span>}
        </span>
        {t.tokens ? <span className="shrink-0 font-mono text-[10.5px] text-ink-2">~{t.tokens} tok</span> : null}
        {t.data ? <ChevronRight size={14} className={`mt-0.5 shrink-0 transition ${open ? "rotate-90" : ""}`} /> : null}
      </button>
      {open && t.data ? <pre className="mt-2 max-h-64 overflow-auto rounded-lg bg-ink p-2.5 font-mono text-[10.5px] leading-relaxed text-white/85">{JSON.stringify(t.data, null, 2)}</pre> : null}
    </div>
  );
}

function Empty() {
  return (
    <div className="grid h-full place-items-center py-10 text-center text-sm text-ink-2">
      <div>
        <p className="font-display text-base font-bold text-ink">Press “Run agent”</p>
        <p className="mt-1">Each step appears here: Skill discovery (L1), loading (L2), RAG, MCP calls, validation, and the human approval gate.</p>
      </div>
    </div>
  );
}
