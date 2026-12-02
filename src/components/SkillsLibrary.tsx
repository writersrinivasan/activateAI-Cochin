"use client";
import { useEffect, useMemo, useState } from "react";
import { FolderOpen, FileText, X, Plug, ShieldAlert, Shield, ShieldCheck } from "lucide-react";

export type SkillDTO = {
  name: string;
  description: string;
  persona: string;
  sector: string;
  risk: "low" | "medium" | "high";
  mcpTools: string[];
  outputSections: string[];
  raw: string;
  references: { file: string; content: string; tokens: number }[];
  tokens: { metadata: number; body: number; references: number };
};

const SECTOR_COLOR: Record<string, string> = {
  "Marine exports": "#3b3fd8",
  "Wellness tourism": "#d6287f",
  "Spices & plantations": "#2e9e4f",
  "Cross-industry resilience": "#0e9f8e",
  "Finance (cross-industry)": "#d4a017",
  "IT services & startups": "#0e9f8e",
  "Healthcare & medical value travel": "#e0452b",
};

const RISK = {
  high: { c: "bg-theyyam-50 text-theyyam", icon: ShieldAlert, l: "High risk · human approves" },
  medium: { c: "bg-gold-50 text-[#9a7410]", icon: Shield, l: "Medium risk" },
  low: { c: "bg-leaf-50 text-leaf", icon: ShieldCheck, l: "Low risk" },
};

export function useSkills() {
  const [skills, setSkills] = useState<SkillDTO[]>([]);
  useEffect(() => {
    fetch("/api/skills").then((r) => r.json()).then((j) => setSkills(j.skills));
  }, []);
  return skills;
}

export function SkillsLibrary() {
  const skills = useSkills();
  const [open, setOpen] = useState<SkillDTO | null>(null);

  return (
    <section id="skills" className="section">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-teal">04 · The Skills library</p>
        <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          A Skill is a <span className="text-teal">folder</span>. One required file: <span className="font-mono text-3xl md:text-4xl">SKILL.md</span>
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-ink-2">
          Think of it as <b className="text-ink">training material for an agent</b>: the description is the learning objective, SKILL.md is the lesson plan, references/ are the handouts, scripts/ are the lab exercises. These seven are live files on disk, parsed as you load this page.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
          <Anatomy />
          <DisclosureChart skills={skills} />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.map((s) => {
            const R = RISK[s.risk];
            return (
              <button key={s.name} onClick={() => setOpen(s)} className="card group flex flex-col overflow-hidden text-left transition hover:-translate-y-1 hover:shadow-xl">
                <div className="h-1.5" style={{ background: SECTOR_COLOR[s.sector] ?? "#0e9f8e" }} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ink-2"><FolderOpen size={14} /> {s.sector}</div>
                  <h3 className="mt-2 break-words font-mono text-[13px] font-bold text-ink">{s.name}</h3>
                  <p className="mt-2 line-clamp-4 text-[13px] leading-snug text-ink-2">{s.description}</p>
                  <div className="mt-auto pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${R.c}`}><R.icon size={12} />{s.risk}</span>
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo">{s.persona.split("·")[0].trim()}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal"><Plug size={11} />{s.mcpTools.length} MCP</span>
                    </div>
                    <p className="mt-3 text-xs font-bold text-indigo group-hover:underline">Open SKILL.md →</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      {open && <SkillDrawer skill={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Anatomy() {
  const tree = [
    ["preparing-seafood-export-shipments/", 0, "text-ink font-bold"],
    ["SKILL.md", 1, "text-gold font-bold", "required: frontmatter + workflow"],
    ["references/", 1, "text-teal", "loaded only when needed"],
    ["compliance-by-market.md", 2, "text-ink-2"],
    ["cashflow-rules.md", 2, "text-ink-2"],
    ["scripts/", 1, "text-magenta", "executed, never read into context"],
    ["validate_booking.py", 2, "text-ink-2"],
    ["assets/", 1, "text-indigo", "templates, logos, forms"],
  ] as const;
  return (
    <div className="card bg-ink p-6 text-white">
      <p className="eyebrow text-gold">Anatomy of a Skill</p>
      <pre className="mt-3 overflow-x-auto font-mono text-[13px] leading-7">
        {tree.map(([t, d, c, note]) => (
          <div key={t} className="flex gap-3">
            <span style={{ paddingLeft: d * 20 }} className={c.replace("text-ink-2", "text-white/70").replace("text-ink ", "text-white ")}>{d ? "├─ " : ""}{t}</span>
            {note && <span className="text-white/40"># {note}</span>}
          </div>
        ))}
      </pre>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl bg-indigo p-2.5"><b className="block font-display text-sm">Level 1</b>name + description<br />always loaded</div>
        <div className="rounded-xl bg-theyyam p-2.5"><b className="block font-display text-sm">Level 2</b>SKILL.md body<br />on trigger</div>
        <div className="rounded-xl bg-teal p-2.5"><b className="block font-display text-sm">Level 3</b>references & scripts<br />as needed</div>
      </div>
    </div>
  );
}

/** Single-series bar chart: tokens in the context window under each loading strategy. */
function DisclosureChart({ skills }: { skills: SkillDTO[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const rows = useMemo(() => {
    if (!skills.length) return [];
    const l1 = skills.reduce((a, s) => a + s.tokens.metadata, 0);
    const one = skills.find((s) => s.name.startsWith("preparing")) ?? skills[0];
    const all = skills.reduce((a, s) => a + s.tokens.metadata + s.tokens.body + s.tokens.references, 0);
    return [
      { l: "Level 1: all 7 descriptions", v: l1, note: "What the agent always carries" },
      { l: "+ Level 2: 1 Skill triggered", v: l1 + one.tokens.body, note: "Seafood export Skill body loaded" },
      { l: "+ Level 3: its references", v: l1 + one.tokens.body + one.tokens.references, note: "Only when the task needs them" },
      { l: "Old way: everything up front", v: all, note: "Every Skill fully loaded on every turn" },
    ];
  }, [skills]);
  const max = Math.max(1, ...rows.map((r) => r.v));
  const saving = rows.length ? Math.round((1 - rows[1].v / rows[3].v) * 100) : 0;
  return (
    <div className="card p-6">
      <p className="eyebrow text-indigo">Progressive disclosure · why Skills scale to hundreds</p>
      <h3 className="mt-1 font-display text-lg font-bold">Tokens in the agent’s context (approx.)</h3>
      <div className="mt-4 space-y-3" onMouseLeave={() => setHover(null)}>
        {rows.map((r, k) => (
          <div key={r.l} onMouseEnter={() => setHover(k)} className="relative">
            <div className="flex justify-between text-[13px]"><span className="font-semibold">{r.l}</span><span className="font-mono font-bold">{r.v.toLocaleString()}</span></div>
            <div className="mt-1 h-6 rounded-md bg-cream">
              <div className="h-full rounded-r-[4px] transition-all duration-700" style={{ width: `${(r.v / max) * 100}%`, background: k === 3 ? "#9aa3b5" : "#3b3fd8", opacity: hover === null || hover === k ? 1 : 0.45 }} />
            </div>
            {hover === k && <div className="absolute right-0 top-0 z-10 -translate-y-full rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white shadow-lg">{r.note} · {r.v.toLocaleString()} tokens</div>}
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-xl bg-leaf-50 p-3 text-sm"><b className="text-leaf">{saving}% less context</b> than loading everything, and the gap widens with every Skill you add. That means lower cost, faster answers and less confusion for the model.</p>
    </div>
  );
}

function SkillDrawer({ skill, onClose }: { skill: SkillDTO; onClose: () => void }) {
  const [tab, setTab] = useState<string>("SKILL.md");
  const fm = skill.raw.match(/^---[\s\S]*?---/)?.[0] ?? "";
  const body = skill.raw.slice(fm.length);
  const ref = skill.references.find((r) => r.file === tab);
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/50 backdrop-blur-sm" onClick={onClose}>
      <div className="h-full w-full max-w-3xl overflow-y-auto bg-cream shadow-2xl rise" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-6 py-4">
          <div>
            <p className="eyebrow text-teal">{skill.sector} · {skill.persona}</p>
            <h3 className="font-mono text-base font-bold">{skill.name}/</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 hover:bg-cream"><X size={20} /></button>
        </div>
        <div className="px-6 pt-4">
          <div className="flex flex-wrap gap-2">
            {["SKILL.md", ...skill.references.map((r) => r.file)].map((f) => (
              <button key={f} onClick={() => setTab(f)} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${tab === f ? "bg-ink text-white" : "bg-white text-ink-2 border border-line"}`}><FileText size={13} />{f}</button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg bg-indigo-50 p-2"><b className="text-indigo">L1</b> ≈ {skill.tokens.metadata} tokens</div>
            <div className="rounded-lg bg-theyyam-50 p-2"><b className="text-theyyam">L2</b> ≈ {skill.tokens.body} tokens</div>
            <div className="rounded-lg bg-teal-50 p-2"><b className="text-teal">L3</b> ≈ {skill.tokens.references} tokens</div>
          </div>
        </div>
        <pre className="m-6 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-ink p-5 font-mono text-[12.5px] leading-6 text-white/85">
          {ref ? (
            ref.content
          ) : (
            <>
              <span className="block rounded-md bg-indigo/40 text-[#c9cbff]" title="Level 1: always in context">{fm}</span>
              <span className="block" title="Level 2: loaded when triggered">{body}</span>
            </>
          )}
        </pre>
      </div>
    </div>
  );
}
