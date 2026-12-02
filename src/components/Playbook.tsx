"use client";
import { useState } from "react";
import { Copy, Check, Repeat, NotebookPen, ClipboardCheck, FolderPlus, PenLine, Cog, FlaskConical, Share2 } from "lucide-react";

const STEPS = [
  { icon: Repeat, t: "Pick a task you repeat", d: "Something you’ve explained 3+ times: a buyer quote, a month-end review, a guest package. Repetition means it’s worth a Skill.", who: "Business owner" },
  { icon: NotebookPen, t: "Do it once with AI, and take notes", d: "Every correction you make and every “no, we always…” you say. That list is the Skill’s content.", who: "Domain expert" },
  { icon: ClipboardCheck, t: "Write 3 test cases first", d: "Real questions + what a good answer must contain. Record how AI does today: that’s your baseline.", who: "Expert + analyst" },
  { icon: FolderPlus, t: "Create the folder & description", d: "Name it like an action (managing-receivables). Describe what it does + when to use it, in your team’s words.", who: "Anyone" },
  { icon: PenLine, t: "Write the minimum steps that pass", d: "Workflow, decision rules, gotchas. Skip what AI already knows. Put long tables in references/.", who: "Domain expert" },
  { icon: Cog, t: "Script the fragile parts", d: "Anything that must be exact (calculations, validations, data pulls) becomes a small script.", who: "IT / CTO team" },
  { icon: FlaskConical, t: "Test in a fresh session", d: "Does it trigger? Is the answer right? Try a smaller, cheaper model too: if it works there, your instructions are clear.", who: "Analyst" },
  { icon: Share2, t: "Version, approve, share", d: "Store in Git or a shared drive, have an owner, review changes like a policy update, and roll out to the team.", who: "CTO + process owner" },
];

const TEMPLATE = `---
name: managing-customer-collections
description: Ranks overdue invoices and drafts polite reminders in English and Malayalam
  using our collection policy. Use when the user asks about overdue payments, receivables,
  "who owes us", or collection follow-ups.
---

# Managing customer collections

## When this applies
Customer dues over 30 days. OUT of scope: legal notices.

## Workflow
- [ ] 1. Pull receivables via \`tally.get_receivables\`
- [ ] 2. Bucket by age: 0-30, 31-45, 46-90, 90+
- [ ] 3. Rank by amount x likelihood; focus on top 5
- [ ] 4. Draft reminders (friendly, then firm). Never threatening.
- [ ] 5. Finance head approves before sending.

## Rules & gotchas
- Never auto-send. Relationships come first.
- Mention MSME status politely after day 45.

## Output format
ALWAYS: Summary · Ageing table · Top 5 actions · Drafts

## More detail
- Collection policy → references/policy.md`;

const PLAN = [
  { w: "Week 1", t: "See it", c: "from-indigo to-[#6366f1]", items: ["Leaders use an AI assistant daily for real work", "List 10 repeated decisions/tasks per function", "Pick 2 with clear owners"] },
  { w: "Week 2", t: "Write it", c: "from-theyyam to-magenta", items: ["Expert + analyst write 2 Skills", "One pure-instruction, one with a script/validation", "3 test cases each"] },
  { w: "Week 3", t: "Prove it", c: "from-teal to-leaf", items: ["Run tests: before vs after", "Add MCP connector to one system (Tally / CRM / Drive)", "Add human approval for money/patient steps"] },
  { w: "Week 4", t: "Scale it", c: "from-gold to-[#f0b429]", items: ["Publish a team Skills library with owners", "Governance: review, versions, security check", "Pick the next 5 Skills from the backlog"] },
];

const CHECKS = [
  "Description says what + when, with words users actually type",
  "SKILL.md is short; long material lives in references/",
  "Every rule has a ‘because’",
  "Exact steps are scripts, not prose",
  "Validation before any money / booking / message",
  "Human approval for high-risk outputs",
  "3+ test cases, baseline recorded",
  "Owner named; changes reviewed like policy",
  "Third-party Skills security-reviewed (scripts can run!)",
  "No sensitive data inside the Skill files",
];

export function Playbook() {
  const [copied, setCopied] = useState(false);
  const [ticked, setTicked] = useState<boolean[]>(Array(CHECKS.length).fill(false));
  return (
    <section id="playbook" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-gold">06 · The leader’s playbook</p>
        <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          From “how we do it here” to a <span className="text-gold">Skill</span>, in 8 steps.
        </h2>
        <p className="mt-3 max-w-3xl text-lg text-ink-2">No new agent, no big IT project. The work is <b className="text-ink">knowledge capture</b>, done by the people who already know the process.</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, t, d, who }, i) => (
            <div key={t} className="card relative overflow-hidden p-5">
              <span className="absolute -right-2 -top-4 font-display text-7xl font-extrabold text-cream">{i + 1}</span>
              <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo to-magenta text-white"><Icon size={18} /></span>
              <h3 className="relative mt-3 font-display text-[16px] font-bold leading-snug">{t}</h3>
              <p className="relative mt-1 text-[13px] leading-snug text-ink-2">{d}</p>
              <span className="relative mt-3 inline-block rounded-full bg-gold-50 px-2 py-0.5 text-[11px] font-bold text-[#9a7410]">{who}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between bg-ink px-5 py-3 text-white">
              <span className="font-mono text-sm">SKILL.md: starter template (Kerala MSME)</span>
              <button onClick={() => { navigator.clipboard.writeText(TEMPLATE); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-bold hover:bg-white/20">
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap bg-[#141f33] p-5 font-mono text-[12px] leading-6 text-white/85">{TEMPLATE}</pre>
          </div>

          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="card border-leaf/40 bg-leaf-50 p-5">
                <h3 className="font-display font-extrabold text-leaf">Reach for a Skill when…</h3>
                <ul className="mt-2 space-y-1.5 text-sm">
                  <li>• The task recurs and must be done the same way</li>
                  <li>• The gap is know-how, rules, templates</li>
                  <li>• The agent already has the tools (code / MCP)</li>
                  <li>• Business teams must own and update it</li>
                </ul>
              </div>
              <div className="card border-theyyam/40 bg-theyyam-50 p-5">
                <h3 className="font-display font-extrabold text-theyyam">Build / orchestrate an agent when…</h3>
                <ul className="mt-2 space-y-1.5 text-sm">
                  <li>• You need hard guarantees on control flow (LangGraph)</li>
                  <li>• Parallel work or isolated context (sub-agents)</li>
                  <li>• Strict latency, cost or audit inside a product</li>
                  <li>• No code-execution runtime is available</li>
                </ul>
              </div>
            </div>
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-extrabold">Pre-ship checklist</h3>
                <span className="font-mono text-xs font-bold text-teal">{ticked.filter(Boolean).length}/{CHECKS.length}</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-cream"><div className="h-full rounded-full bg-teal transition-all" style={{ width: `${(ticked.filter(Boolean).length / CHECKS.length) * 100}%` }} /></div>
              <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {CHECKS.map((c, i) => (
                  <label key={c} className="flex cursor-pointer items-start gap-2 text-[13px]">
                    <input type="checkbox" checked={ticked[i]} onChange={() => setTicked((t) => t.map((x, j) => (j === i ? !x : x)))} className="mt-0.5 accent-teal" />
                    <span className={ticked[i] ? "text-ink-2 line-through" : ""}>{c}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        <h3 className="mt-12 font-display text-2xl font-extrabold">30-day adoption plan for a Kerala enterprise</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {PLAN.map((p) => (
            <div key={p.w} className={`rounded-3xl bg-gradient-to-br ${p.c} p-5 ${p.c.includes("gold") ? "text-ink" : "text-white"}`}>
              <p className="eyebrow opacity-80">{p.w}</p>
              <h4 className="font-display text-2xl font-extrabold">{p.t}</h4>
              <ul className="mt-3 space-y-1.5 text-sm">{p.items.map((it) => <li key={it}>• {it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
