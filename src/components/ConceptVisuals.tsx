"use client";
import { useEffect, useState } from "react";
import { BookOpenText, Plug, Workflow, Play, Pause, ChevronDown, Search, FileSearch, Layers, MessageSquareQuote, HelpCircle, Bot } from "lucide-react";

type Tab = "rag" | "mcp" | "orch";

const TABS: { id: Tab; label: string; icon: typeof BookOpenText; color: string }[] = [
  { id: "rag", label: "RAG: the knowledge", icon: BookOpenText, color: "bg-magenta" },
  { id: "mcp", label: "MCP: the connectors", icon: Plug, color: "bg-gold" },
  { id: "orch", label: "Orchestration: the rhythm", icon: Workflow, color: "bg-indigo" },
];

export function ConceptVisuals() {
  const [tab, setTab] = useState<Tab>("rag");
  return (
    <section id="concepts" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-magenta">03 · Three ideas every leader should see once</p>
        <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          RAG, MCP and orchestration, <span className="text-magenta">explained the Kochi way.</span>
        </h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {TABS.map(({ id, label, icon: Icon, color }) => (
            <button key={id} onClick={() => setTab(id)} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${tab === id ? `${color} ${id === "mcp" ? "text-ink" : "text-white"} shadow` : "bg-cream text-ink-2 hover:bg-gold-50"}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
        <div className="mt-6">{tab === "rag" ? <Rag /> : tab === "mcp" ? <Mcp /> : <Orch />}</div>
      </div>
    </section>
  );
}

function useStepper(n: number, ms = 1600) {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [play, n, ms]);
  return { i, setI, play, setPlay };
}

function Shell({ analogy, title, value, hood, children, play, setPlay }: { analogy: React.ReactNode; title: string; value: string; hood: React.ReactNode; children: React.ReactNode; play: boolean; setPlay: (p: boolean) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
      <div className="space-y-4">
        <div className="card bg-gold-50 p-5">
          <p className="eyebrow text-gold">Kerala analogy</p>
          <div className="mt-2 leading-relaxed">{analogy}</div>
        </div>
        <div className="card p-5">
          <p className="eyebrow text-leaf">Business value</p>
          <p className="mt-2 font-display text-lg font-bold leading-snug">{value}</p>
        </div>
        <div className="card p-5">
          <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-left">
            <span className="eyebrow text-indigo">Under the hood (for the CTOs)</span>
            <ChevronDown size={18} className={`transition ${open ? "rotate-180" : ""}`} />
          </button>
          {open && <div className="rise mt-3 text-sm leading-relaxed text-ink-2">{hood}</div>}
        </div>
      </div>
      <div className="card relative overflow-hidden p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold">{title}</h3>
          <button onClick={() => setPlay(!play)} className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-bold">{play ? <Pause size={13} /> : <Play size={13} />}{play ? "Pause" : "Play"}</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------------- RAG ---------------- */
function Rag() {
  const steps = [
    { icon: HelpCircle, t: "Question", d: "“What does the EU need for our shrimp?”", c: "bg-indigo" },
    { icon: Search, t: "Search", d: "Find the closest passages in your documents (meaning, not just keywords)", c: "bg-teal" },
    { icon: FileSearch, t: "Retrieve", d: "Top 3–4 chunks: “European Union”, “Common to all”…", c: "bg-leaf" },
    { icon: Layers, t: "Augment", d: "Chunks are added to the prompt as evidence", c: "bg-gold" },
    { icon: MessageSquareQuote, t: "Grounded answer", d: "Answer with sources, not memory", c: "bg-magenta" },
  ];
  const { i, setI, play, setPlay } = useStepper(steps.length);
  const docs = ["SOP manual", "Buyer specs", "Lab reports", "Policies", "Price lists", "Past emails"];
  return (
    <Shell
      play={play}
      setPlay={setPlay}
      title="Retrieval-Augmented Generation"
      analogy={<>The <b>munshi (ledger clerk) at a Mattancherry spice warehouse</b> never answers a buyer from memory. He pulls the right ledger page first, then answers. RAG makes AI do the same with <i>your</i> documents.</>}
      value="Answers grounded in your own SOPs, contracts and price lists, with fewer hallucinations and a source you can audit."
      hood={<>Documents are split into chunks, embedded as vectors and stored in a vector DB (Chroma, FAISS, pgvector, Azure AI Search). At query time: embed the question → top-k similarity search (often hybrid with BM25) → optional re-rank → stuff into context. Quality levers: chunking strategy, metadata filters, re-ranking, and evaluation sets. In this app, each Skill’s <code>references/</code> folder is the knowledge base and BM25 does the retrieval.</>}
    >
      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {docs.map((d, k) => (
          <div key={d} className={`rounded-lg border px-2 py-2 text-center text-[11px] font-semibold transition ${i >= 2 && k < 2 ? "border-leaf bg-leaf-50 text-leaf scale-105" : "border-line bg-cream text-ink-2"}`}>📄 {d}</div>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-2 md:flex-row md:items-stretch">
        {steps.map((s, k) => (
          <button key={s.t} onClick={() => { setI(k); setPlay(false); }} className={`flex flex-1 flex-col items-center rounded-2xl border p-3 text-center transition ${k === i ? "border-transparent bg-ink text-white shadow-lg -translate-y-1" : k < i ? "border-line bg-white" : "border-dashed border-line bg-cream/60 text-ink-2"}`}>
            <span className={`grid h-10 w-10 place-items-center rounded-xl text-white ${s.c} ${k === i ? "pulse" : ""}`}><s.icon size={18} /></span>
            <span className="mt-2 font-display text-sm font-bold">{s.t}</span>
            <span className={`mt-1 text-[11.5px] leading-snug ${k === i ? "text-white/80" : "text-ink-2"}`}>{s.d}</span>
          </button>
        ))}
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-cream"><div className="h-full rounded-full bg-gradient-to-r from-indigo via-teal to-magenta transition-all duration-700" style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
    </Shell>
  );
}

/* ---------------- MCP ---------------- */
function Mcp() {
  const systems = [
    { t: "Tally / ERP", c: "#d4a017" },
    { t: "Port system", c: "#0e9f8e" },
    { t: "Hospital HIS", c: "#e0452b" },
    { t: "Resort PMS", c: "#d6287f" },
    { t: "WhatsApp Business", c: "#2e9e4f" },
    { t: "Google Drive", c: "#3b3fd8" },
    { t: "CRM", c: "#0e9f8e" },
    { t: "Weather / alerts", c: "#3b3fd8" },
  ];
  const { i, play, setPlay } = useStepper(systems.length, 900);
  const R = 135, cx = 200, cy = 170;
  return (
    <Shell
      play={play}
      setPlay={setPlay}
      title="Model Context Protocol"
      analogy={<>At <b>ICTT Vallarpadam</b> any ship can unload any cargo because everything travels in a <b>standard container</b>. MCP is that container standard between AI and your systems: build the connector once and every agent can dock.</>}
      value="Stop paying for custom integrations per AI tool. One MCP server for Tally or your HIS serves every agent you adopt, now and later."
      hood={<>MCP is an open protocol (JSON-RPC 2.0) where an <i>MCP server</i> exposes <code>tools</code>, <code>resources</code> and <code>prompts</code>; the agent (MCP client) discovers them and calls <code>tools/call</code>. Transports: stdio locally, streamable HTTP remotely. Pair it with auth (OAuth), least-privilege scopes and audit logs. Skills reference tools by fully qualified name, e.g. <code>msme-ledger.get_receivables</code>. MCP is the “what/where”; the Skill is the “how”.</>}
    >
      <svg viewBox="0 0 400 340" className="mx-auto mt-2 w-full max-w-[520px]" role="img" aria-label="Agent connected to business systems via MCP">
        {systems.map((s, k) => {
          const a = (k / systems.length) * Math.PI * 2 - Math.PI / 2;
          const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
          const on = k === i;
          return (
            <g key={s.t}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={on ? s.c : "#e8e1d0"} strokeWidth={on ? 3 : 2} className={on ? "flow" : ""} />
              <rect x={x - 54} y={y - 16} width={108} height={32} rx={10} fill={on ? s.c : "#fff"} stroke={s.c} strokeWidth={2} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={on ? "#fff" : "#0f1b2d"}>{s.t}</text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={48} fill="#0f1b2d" />
        <circle cx={cx} cy={cy} r={56} fill="none" stroke="#d4a017" strokeWidth={2} strokeDasharray="4 5" className="flow" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">Vallam agent</text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10.5" fill="#d4a017">MCP client</text>
      </svg>
      <p className="text-center font-mono text-xs text-ink-2">→ tools/call · <b className="text-ink">{systems[i].t}</b></p>
    </Shell>
  );
}

/* ---------------- Orchestration ---------------- */
function Orch() {
  const nodes = [
    { id: "discover", t: "Discover Skill", x: 60, y: 40 },
    { id: "load", t: "Load SKILL.md", x: 200, y: 40 },
    { id: "rag", t: "RAG", x: 340, y: 10 },
    { id: "mcp", t: "MCP tools", x: 340, y: 72 },
    { id: "compose", t: "Compose", x: 480, y: 40 },
    { id: "check", t: "Validate", x: 480, y: 140 },
    { id: "human", t: "Human approve", x: 300, y: 160 },
    { id: "done", t: "Deliver", x: 110, y: 160 },
  ];
  const order = ["discover", "load", "rag", "mcp", "compose", "check", "human", "done"];
  const { i, play, setPlay } = useStepper(order.length, 1100);
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges: [string, string, string?][] = [["discover", "load"], ["load", "rag"], ["load", "mcp"], ["rag", "compose"], ["mcp", "compose"], ["compose", "check"], ["check", "compose", "fix"], ["check", "human"], ["human", "done"]];
  return (
    <Shell
      play={play}
      setPlay={setPlay}
      title="AI orchestration with LangGraph"
      analogy={<>In a <b>Nehru Trophy snake-boat race</b>, 100+ oarsmen win because of the <b>vanchipattu</b> rhythm: who pulls when, in what order, and when the captain calls a correction. LangGraph is that rhythm for AI steps.</>}
      value="Predictable, auditable workflows: every step is logged, failures loop back to be fixed, and a human signs off where money or patients are involved."
      hood={<>LangGraph models a workflow as a <b>state graph</b>: nodes (functions), edges (fixed order), conditional edges (branching / loops), shared typed state, a <b>checkpointer</b> (pause and resume, time-travel), and <code>interrupt()</code> for human-in-the-loop. RAG and MCP run in parallel here (fan-out → fan-in). Use LangGraph when you need hard guarantees on control flow; let Skills carry the domain know-how.</>}
    >
      <svg viewBox="0 0 560 210" className="mt-4 w-full" role="img" aria-label="LangGraph workflow diagram">
        <defs>
          <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3a4660" /></marker>
        </defs>
        {edges.map(([a, b, l]) => {
          const A = pos[a], B = pos[b];
          const loop = l === "fix";
          const d = loop ? `M${A.x + 40} ${A.y - 14} C ${A.x + 80} ${A.y - 50}, ${B.x + 80} ${B.y + 50}, ${B.x + 40} ${B.y + 14}` : `M${A.x + (B.x > A.x ? 48 : B.x < A.x ? -48 : 0)} ${A.y + (B.y > A.y && B.x === A.x ? 14 : 0)} L${B.x + (B.x > A.x ? -50 : B.x < A.x ? 50 : 0)} ${B.y + (B.y > A.y && B.x === A.x ? -14 : 0)}`;
          return (
            <g key={a + b}>
              <path d={d} fill="none" stroke={loop ? "#e0452b" : "#3a4660"} strokeWidth={1.6} markerEnd="url(#ar)" strokeDasharray={loop ? "5 4" : undefined} />
              {loop && <text x={A.x + 92} y={A.y - 52} fontSize="10" fill="#e0452b" fontWeight="700">fix → retry</text>}
            </g>
          );
        })}
        {nodes.map((n) => {
          const k = order.indexOf(n.id);
          const on = k === i, past = k < i;
          return (
            <g key={n.id}>
              <rect x={n.x - 48} y={n.y - 14} width={96} height={28} rx={14} fill={on ? "#3b3fd8" : past ? "#e8e9ff" : "#fff"} stroke={on ? "#3b3fd8" : "#c9c3b2"} strokeWidth={1.5} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={on ? "#fff" : "#0f1b2d"}>{n.t}</text>
            </g>
          );
        })}
        <g transform="translate(18 188)">
          <Bot x={0} y={-10} width={14} height={14} color="#0e9f8e" />
          <text x={20} y={1} fontSize="10" fill="#3a4660">Shared state flows through every node: query · skills · chunks · tool results · draft · approval</text>
        </g>
      </svg>
    </Shell>
  );
}
