"use client";
import { useMemo, useState } from "react";
import { Search, Star } from "lucide-react";

type Term = { t: string; cat: string; d: string; ex?: string; critical?: boolean };

const CATS: Record<string, string> = {
  Foundations: "bg-indigo text-white",
  Skills: "bg-theyyam text-white",
  Knowledge: "bg-magenta text-white",
  Connectivity: "bg-gold text-ink",
  Orchestration: "bg-teal text-white",
  "Governance & safety": "bg-ink text-white",
  Business: "bg-leaf text-white",
};

const TERMS: Term[] = [
  { t: "Agentic AI", cat: "Foundations", critical: true, d: "AI that doesn’t just answer but acts: it plans steps, uses tools, checks results and works toward a goal with limited supervision.", ex: "Checks the vessel schedule, FX and compliance, then drafts a shipment plan." },
  { t: "AI Agent", cat: "Foundations", critical: true, d: "A software loop around an LLM: think → act (call a tool) → observe → repeat until the goal is met.", ex: "Vallam is one general agent." },
  { t: "LLM (Large Language Model)", cat: "Foundations", critical: true, d: "The reasoning engine (Llama, GPT, Claude, Gemini). Predicts text, and can write code and plan. The “processor” in the stack." },
  { t: "Agent loop / runtime", cat: "Foundations", d: "The software that runs the agent: manages context, tool calls and turns. Increasingly a commodity (Claude Code, Codex, Cursor, Copilot)." },
  { t: "Context window", cat: "Foundations", critical: true, d: "The agent’s working memory for one task, measured in tokens. Everything it reads competes for this space, which is why Skills load on demand." },
  { t: "Token", cat: "Foundations", d: "The unit AI reads and bills in, roughly ¾ of an English word. Fewer tokens means lower cost and faster answers." },
  { t: "Prompt / system prompt", cat: "Foundations", d: "Instructions to the model. The system prompt holds global rules that apply to every request: identity, tone, red lines." },
  { t: "Hallucination", cat: "Foundations", critical: true, d: "A confident but wrong answer. Reduced by RAG grounding, validation scripts and human review." },

  { t: "Agent Skill", cat: "Skills", critical: true, d: "A folder of instructions, scripts and resources that gives a general agent expertise for one recurring task. Write once, reuse across agents. An open standard (agentskills.io).", ex: "advising-cardamom-auction-sales/" },
  { t: "SKILL.md", cat: "Skills", critical: true, d: "The one required file in a Skill: YAML frontmatter (name + description) followed by the workflow, rules, gotchas and output format." },
  { t: "Skill description", cat: "Skills", critical: true, d: "The 1–2 sentences the agent reads to decide whether to use the Skill. It must say what it does + when to use it, in the words users actually type. If it never triggers, you don’t have a Skill." },
  { t: "Progressive disclosure", cat: "Skills", critical: true, d: "Loading knowledge in layers: Level 1 description (always), Level 2 SKILL.md body (when triggered), Level 3 references/scripts (as needed). This is how hundreds of Skills fit." },
  { t: "references/", cat: "Skills", d: "Supporting documents inside a Skill (policies, rate cards, checklists), read only when the task needs them." },
  { t: "scripts/", cat: "Skills", d: "Code the agent runs for anything that must be exact (calculations, validation, data pulls). Only the output enters context." },
  { t: "Degrees of freedom", cat: "Skills", d: "How tightly a Skill constrains the agent: high (judgment, prose guidance), medium (preferred pattern) or low (exact command, for anything destructive or financial)." },
  { t: "Gotchas", cat: "Skills", d: "The non-obvious rules experts carry in their heads (“use the document cut-off, not the departure date”). The most valuable lines in a Skill." },
  { t: "skill-creator", cat: "Skills", d: "A Skill that helps the agent turn a successful conversation into a new Skill draft, with description and test cases." },

  { t: "RAG (Retrieval-Augmented Generation)", cat: "Knowledge", critical: true, d: "Look up the relevant passages from your documents first, then answer using them as evidence. Grounds AI in your data instead of its memory." },
  { t: "Embedding", cat: "Knowledge", d: "A list of numbers representing the meaning of text, so “prawn shipment” and “shrimp export” land close together." },
  { t: "Vector database", cat: "Knowledge", d: "Stores embeddings for fast meaning-based search: Chroma, FAISS, pgvector, Azure AI Search, Pinecone." },
  { t: "Chunking", cat: "Knowledge", d: "Splitting documents into retrievable pieces (by heading, paragraph or size). Bad chunking is the #1 cause of poor RAG answers." },
  { t: "Hybrid search / re-ranking", cat: "Knowledge", d: "Combining keyword (BM25) and meaning-based search, then re-ordering results by relevance before the model sees them." },
  { t: "Grounding / citation", cat: "Knowledge", d: "Tying each claim in the answer to a source passage, so a CFO or auditor can verify it." },

  { t: "MCP (Model Context Protocol)", cat: "Connectivity", critical: true, d: "An open standard for connecting AI agents to tools and data (Tally, ERP, CRM, Drive, HIS). Build a connector once and any MCP-compatible agent can use it.", ex: "msme-ledger.get_receivables" },
  { t: "MCP server / tool", cat: "Connectivity", d: "A connector exposing actions (tools), data (resources) and templates (prompts) from one system to agents." },
  { t: "Tool calling / function calling", cat: "Connectivity", d: "The model asking the runtime to run a named function with arguments, such as fetching the vessel schedule." },
  { t: "A2A (Agent-to-Agent)", cat: "Connectivity", d: "A protocol for agents from different vendors to discover each other and delegate tasks. MCP connects agents to tools; A2A connects agents to agents." },
  { t: "API", cat: "Connectivity", d: "The programmable door into a software system. MCP servers usually wrap existing APIs." },

  { t: "AI orchestration", cat: "Orchestration", critical: true, d: "Coordinating steps, tools, agents and humans in a reliable order with shared state: the vanchipattu rhythm of the boat." },
  { t: "LangGraph", cat: "Orchestration", critical: true, d: "A framework for building agent workflows as graphs: nodes, edges, conditional branches, loops, checkpoints and human interrupts. Used in this app." },
  { t: "State", cat: "Orchestration", d: "The shared memory that flows through every node of a workflow: query, chosen Skills, data, draft, approval." },
  { t: "Node / edge / conditional edge", cat: "Orchestration", d: "A node is a step. An edge is the fixed next step. A conditional edge is a branch decided at run time (e.g. failed validation → retry)." },
  { t: "Checkpointer", cat: "Orchestration", d: "Saves workflow state after each step, so it can pause for approval, resume later, or be replayed for audit." },
  { t: "Multi-agent system", cat: "Orchestration", d: "Several specialised agents collaborating (supervisor, researcher, writer). Useful for parallel work; often over-used where Skills suffice." },
  { t: "Sub-agent", cat: "Orchestration", d: "A helper agent with its own isolated context, used for parallel or noisy work, which returns only its result." },
  { t: "ReAct", cat: "Orchestration", d: "Reason + Act: the agent alternates thinking and tool use, observing results each time. The pattern behind most agent loops." },

  { t: "Human-in-the-loop (HITL)", cat: "Governance & safety", critical: true, d: "A required human approval at defined points, like a maker-checker in banking. The graph pauses; nothing is sent until approved." },
  { t: "Guardrails", cat: "Governance & safety", critical: true, d: "Rules and checks that keep the agent inside safe limits: input filters, output validation, allowed tools, spending caps." },
  { t: "Evals (evaluations)", cat: "Governance & safety", critical: true, d: "Test cases that measure whether a Skill or agent gives the right result, before and after every change. No evals means no evidence it works." },
  { t: "Observability / tracing", cat: "Governance & safety", d: "Logging every step, tool call and token so you can audit decisions and debug failures, as in the execution trace in the studio." },
  { t: "Least privilege", cat: "Governance & safety", d: "Give each agent or MCP tool only the access it needs: read-only ledger access, not payment rights." },
  { t: "Prompt injection", cat: "Governance & safety", critical: true, d: "Hidden instructions inside documents, emails or web pages that try to hijack an agent. Mitigate with least privilege, HITL and content isolation." },
  { t: "Skill supply-chain risk", cat: "Governance & safety", d: "Third-party Skills can contain executable scripts. Install them like software packages: review, verify the source, pin versions." },
  { t: "BYOK (Bring Your Own Key)", cat: "Governance & safety", d: "You supply your own AI-provider API key, so you control the cost, data agreement and provider. Used for Groq in this app." },

  { t: "SkillOps", cat: "Business", d: "Running Skills like software: owners, versions, reviews, changelogs, usage analytics and retirement of unused Skills." },
  { t: "Codified procedural knowledge", cat: "Business", critical: true, d: "Your team’s “how we do it here”, written down so agents (and new hires) execute it consistently. The durable moat in the agent era." },
  { t: "Agentic workflow ROI", cat: "Business", d: "Value = (time saved + errors avoided + speed to decision) − (model cost + build + governance). Measure on 3–5 real tasks before scaling." },
  { t: "Groq", cat: "Business", d: "An AI inference provider known for very fast responses on open models (e.g. Llama). Powers the assistant here via BYOK." },
];

export function Glossary() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [crit, setCrit] = useState(false);
  const list = useMemo(
    () =>
      TERMS.filter((t) => (cat === "All" || t.cat === cat) && (!crit || t.critical) && (t.t + t.d + (t.ex ?? "")).toLowerCase().includes(q.toLowerCase())),
    [q, cat, crit],
  );
  return (
    <section id="glossary" className="section">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-indigo">07 · Glossary</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {TERMS.length} words every <span className="text-indigo">AI-ready leader</span> should own.
        </h2>
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-2" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: RAG, MCP, HITL, Skill…" className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-3 outline-none focus:border-indigo" />
          </div>
          <button onClick={() => setCrit(!crit)} className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold ${crit ? "bg-gold text-ink" : "bg-white ring-1 ring-line"}`}>
            <Star size={15} className={crit ? "fill-ink" : ""} /> Critical only ({TERMS.filter((t) => t.critical).length})
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {["All", ...Object.keys(CATS)].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3 py-1 text-xs font-bold transition ${cat === c ? (CATS[c] ?? "bg-ink text-white") : "bg-white text-ink-2 ring-1 ring-line"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <div key={t.t} className={`card rise p-5 ${t.critical ? "ring-1 ring-gold/60" : ""}`}>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-[16px] font-extrabold leading-snug">{t.t}</h3>
                {t.critical && <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold-50 px-2 py-0.5 text-[10px] font-extrabold text-[#9a7410]"><Star size={10} className="fill-gold text-gold" /> CRITICAL</span>}
              </div>
              <span className={`mt-1 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold ${CATS[t.cat]}`}>{t.cat}</span>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{t.d}</p>
              {t.ex && <p className="mt-2 rounded-lg bg-cream px-2.5 py-1.5 font-mono text-[11.5px] text-teal">e.g. {t.ex}</p>}
            </div>
          ))}
          {!list.length && <p className="text-ink-2">No terms match.</p>}
        </div>
      </div>
    </section>
  );
}
