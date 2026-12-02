import { Bot, FileText, X, Check, Quote } from "lucide-react";

const STACK = [
  { t: "Skills: the “how”", d: "Your procedures, rules & templates. Loaded on demand. Written by your experts.", c: "from-theyyam to-magenta", you: true },
  { t: "MCP: the “what / where”", d: "Standard connectors to Tally, ERP, CRM, port systems, HIS…", c: "from-gold to-[#f0b429]" },
  { t: "Runtime: files + code", d: "Where scripts run and Skills wait until needed.", c: "from-teal to-leaf" },
  { t: "Agent loop", d: "Plans, calls tools, manages context. A commodity now.", c: "from-indigo to-[#6366f1]" },
  { t: "Model (LLM)", d: "Raw reasoning: Llama, GPT, Claude, Gemini…", c: "from-ink to-[#28385a]" },
];

const MOVES = [
  ["The agent is generic", "Finance, legal and coding agents turned out to share one core loop."],
  ["Code is the universal interface", "An agent that can run code can reach almost any system."],
  ["The gap is expertise, not IQ", "It doesn't know your GST quirks, your buyer's spec, your SOP."],
  ["Package expertise as Skills", "A folder: SKILL.md + references + scripts. Write once, reuse everywhere."],
];

const OLD = ["Export agent", "Resort agent", "Spice agent", "Finance agent", "RFP agent", "Hospital agent", "Flood agent"];

export function ShiftSection() {
  return (
    <section id="shift" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-theyyam">01 · The shift</p>
        <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Agents aren’t dead. <span className="text-theyyam">Bespoke agents</span> are.
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-ink-2">
          Anthropic’s Agent Skills creators (Barry Zhang & Mahesh Murag) put it as <i>“Don’t Build Agents, Build Skills Instead.”</i> The durable asset moves up a layer, from custom agent code to <b className="text-ink">codified business know-how</b>.
        </p>

        <div className="mt-8 rounded-3xl bg-gradient-to-r from-indigo to-magenta p-6 text-white md:p-8">
          <Quote className="opacity-60" />
          <p className="mt-2 font-display text-2xl font-bold md:text-3xl">“The agent underneath is actually more universal than we thought.”</p>
          <p className="mt-2 text-sm opacity-80">Barry Zhang, Anthropic (AI Engineer Code Summit, Nov 2025)</p>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {MOVES.map(([t, d], i) => (
            <div key={t} className="card p-5">
              <span className="font-display text-3xl font-extrabold text-gold">0{i + 1}</span>
              <h3 className="mt-1 font-display text-lg font-bold">{t}</h3>
              <p className="mt-1 text-sm text-ink-2">{d}</p>
            </div>
          ))}
        </div>

        {/* Old vs new infographic */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="card border-theyyam/30 p-6">
            <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-theyyam-50 text-theyyam"><X size={18} /></span><h3 className="font-display text-xl font-bold">Old way: one agent per use case</h3></div>
            <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {OLD.map((o) => (
                <div key={o} className="flex flex-col items-center rounded-xl bg-theyyam-50 p-2 text-center">
                  <Bot className="text-theyyam" size={22} />
                  <span className="mt-1 text-[10.5px] font-semibold leading-tight">{o}</span>
                </div>
              ))}
            </div>
            <ul className="mt-5 space-y-1.5 text-sm text-ink-2">
              <li>• 7 codebases, 7 prompt stacks, 7 vendor contracts</li>
              <li>• Expertise locked inside engineering, so business teams can’t edit it</li>
              <li>• Every new idea becomes an IT project</li>
            </ul>
          </div>
          <div className="card border-leaf/30 p-6">
            <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-leaf-50 text-leaf"><Check size={18} /></span><h3 className="font-display text-xl font-bold">New way: one agent + a Skills library</h3></div>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex flex-col items-center rounded-2xl bg-indigo p-4 text-white"><Bot size={34} /><span className="mt-1 text-xs font-bold">1 general agent</span></div>
              <div className="flex-1">
                <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                  {OLD.map((o) => (
                    <div key={o} className="flex flex-col items-center rounded-lg bg-leaf-50 p-1.5 text-center">
                      <FileText className="text-leaf" size={18} />
                      <span className="mt-0.5 text-[10px] font-semibold leading-tight">{o.replace(" agent", "")}.md</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <ul className="mt-5 space-y-1.5 text-sm text-ink-2">
              <li>• One runtime to secure, govern and pay for</li>
              <li>• Skills are plain files: your CFO, doctor or planter can review them</li>
              <li>• A new use case is a new folder, ready in days instead of a quarter</li>
            </ul>
          </div>
        </div>

        {/* Stack + Vallam metaphor */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-indigo">The new agent stack · Processor → OS → Apps</p>
            <div className="mt-4 space-y-2">
              {STACK.map((s) => (
                <div key={s.t} className={`relative flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r ${s.c} px-5 py-3.5 text-white shadow-sm`}>
                  <span className="font-display font-bold">{s.t}</span>
                  <span className="max-w-[55%] text-right text-xs opacity-90">{s.d}</span>
                  {s.you && <span className="absolute -right-2 -top-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-ink">YOUR MOAT</span>}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-ink-2">Few companies build processors or operating systems. Millions build apps. <b className="text-ink">Skills are the apps of the agent era.</b></p>
          </div>

          <div className="card overflow-hidden">
            <div className="bg-gradient-to-b from-[#cdeee9] to-[#9fd9cf] p-4">
              <p className="eyebrow text-ink">The Kerala metaphor · ചുണ്ടൻ വള്ളം (Chundan Vallam)</p>
              <SnakeBoat />
            </div>
            <div className="grid grid-cols-2 gap-px bg-line text-sm">
              {[
                ["The boat", "General agent (one hull, reused every race)", "bg-indigo-50"],
                ["The oarsmen", "Skills: each one an expert, joining when needed", "bg-leaf-50"],
                ["Vanchipattu rhythm", "LangGraph orchestration: shared state, timing, order", "bg-gold-50"],
                ["Jetties & ghats", "MCP: standard docking to every system", "bg-teal-50"],
                ["The river's memory", "RAG: knowledge fetched only when needed", "bg-magenta-50"],
                ["The captain", "Human-in-the-loop: approves the final stroke", "bg-theyyam-50"],
              ].map(([a, b, c]) => (
                <div key={a} className={`${c} p-3`}><b className="font-display">{a}</b><div className="text-ink-2">{b}</div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SnakeBoat() {
  const oars = Array.from({ length: 9 }, (_, i) => 70 + i * 34);
  return (
    <svg viewBox="0 0 440 150" className="w-full" role="img" aria-label="Snake boat with oarsmen labelled as Skills">
      <path d="M0 118 Q110 108 220 118 T440 118 V150 H0Z" fill="#0e9f8e" opacity=".35" />
      <path d="M0 128 Q110 120 220 128 T440 128 V150 H0Z" fill="#0e9f8e" opacity=".5" />
      <g className="bob">
        <path d="M30 100 L400 100 Q420 98 432 40 Q428 92 404 112 L46 112 Q34 110 30 100Z" fill="#0f1b2d" />
        <path d="M40 102 L400 102" stroke="#d4a017" strokeWidth="3" />
        {oars.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={86} r={6} fill={["#e0452b", "#2e9e4f", "#3b3fd8", "#d6287f", "#d4a017"][i % 5]} />
            <rect x={x - 5} y={91} width={10} height={9} rx={3} fill="#fbf8f1" />
            <g style={{ transformOrigin: `${x}px 96px`, animationDelay: `${i * 0.04}s` }} className="oar">
              <line x1={x} y1={96} x2={x - 8} y2={128} stroke="#7a4b1c" strokeWidth={2.5} strokeLinecap="round" />
            </g>
          </g>
        ))}
        <text x={20} y={60} fontSize="11" fontWeight="700" fill="#0f1b2d">♪ LangGraph rhythm</text>
        <text x={330} y={76} fontSize="10" fontWeight="700" fill="#0f1b2d">Skills →</text>
      </g>
    </svg>
  );
}
