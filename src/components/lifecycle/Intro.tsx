"use client";
import { MessageSquare, Bot, ArrowRight, Brain, Hand, BookOpen, NotebookPen, Music2 } from "lucide-react";
import { RUN_SHEET } from "./data";
import { SayThis, SectionHead } from "./shared";

const RECIPE = [
  { icon: Brain, name: "A brain", plain: "Understands & decides", tech: "LLM", c: "#d6287f" },
  { icon: Hand, name: "Hands", plain: "Uses your systems", tech: "Tools · MCP", c: "#d4a017" },
  { icon: BookOpen, name: "Manuals", plain: "Knows how you work", tech: "Skills · SKILL.md", c: "#e0452b" },
  { icon: NotebookPen, name: "A memory", plain: "Remembers context", tech: "State · RAG", c: "#7b3fe4" },
  { icon: Music2, name: "A rhythm", plain: "Does steps in order", tech: "Orchestration · LangGraph", c: "#0e9f8e" },
];

export function RunSheet() {
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow text-indigo">Your 30-minute run sheet</p>
        <p className="text-xs text-ink-2">Click a block to jump there</p>
      </div>
      <div className="mt-3 flex h-12 overflow-hidden rounded-xl">
        {RUN_SHEET.map((r) => (
          <a key={r.title} href={r.where} title={`${r.title}: ${r.note}`} className="group relative flex items-center justify-center border-r-2 border-white text-[11px] font-bold text-white transition hover:brightness-110" style={{ width: `${(r.mins / 30) * 100}%`, background: r.color }}>
            <span className="truncate px-1">{r.mins}′</span>
          </a>
        ))}
      </div>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-2"><span>0:00</span><span>10:00</span><span>20:00</span><span>30:00</span></div>
      <ol className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {RUN_SHEET.map((r) => (
          <li key={r.title}>
            <a href={r.where} className="block h-full rounded-xl border border-line p-3 transition hover:border-indigo hover:bg-indigo-50/40">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />
                <span className="font-mono text-[11px] font-bold text-ink-2">{String(r.start).padStart(2, "0")}:00 · {r.mins} min</span>
              </div>
              <b className="mt-1 block text-[14px] leading-snug">{r.title}</b>
              <span className="mt-1 block text-[12px] leading-snug text-ink-2">{r.note}</span>
              <span className="mt-1 block font-mono text-[10.5px] text-teal">{r.where.startsWith("/#") ? "main page" : "this page"} →</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function WhatIsAgent() {
  return (
    <section className="section bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead id="what" eyebrow="Chapter 1 · What is an agent?" color="#d6287f" title="An assistant answers." accent="An agent gets it done." mins={3} />

        <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <div className="card p-6">
            <div className="flex items-center gap-2"><span className="grid h-10 w-10 place-items-center rounded-xl bg-cream"><MessageSquare /></span><h3 className="font-display text-xl font-bold">AI assistant (chatbot)</h3></div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-indigo px-3 py-2 text-white">Who owes us money?</div>
              <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-cream px-3 py-2">I can’t see your accounts. Usually, you should check your receivables report and…</div>
            </div>
            <p className="mt-4 text-sm text-ink-2"><b className="text-ink">Gives advice.</b> You still do the work.</p>
          </div>
          <div className="hidden items-center lg:flex"><ArrowRight className="text-gold" size={36} /></div>
          <div className="card border-leaf/40 p-6">
            <div className="flex items-center gap-2"><span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-50 text-leaf"><Bot /></span><h3 className="font-display text-xl font-bold">AI agent</h3></div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-indigo px-3 py-2 text-white">Who owes us money? Send polite reminders.</div>
              <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-leaf-50 px-3 py-2">
                5 customers owe <b>₹58.6 lakh</b>; 3 are past 45 days. I’ve drafted 3 reminders (EN + ML). <b>Approve to send?</b>
              </div>
            </div>
            <p className="mt-4 text-sm text-ink-2"><b className="text-ink">Takes a goal, plans, uses your systems, checks, and asks before acting.</b></p>
          </div>
        </div>

        <h3 className="mt-12 font-display text-2xl font-extrabold">The recipe: five ingredients</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
          {RECIPE.map(({ icon: Icon, name, plain, tech, c }, i) => (
            <div key={name} className="card relative overflow-hidden p-5 text-center">
              <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: c }} />
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: c }}><Icon size={22} /></span>
              <b className="mt-3 block font-display text-lg">{name}</b>
              <span className="block text-sm text-ink-2">{plain}</span>
              <span className="mt-2 inline-block rounded-md bg-cream px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink-2">{tech}</span>
              {i < RECIPE.length - 1 && <span className="absolute -right-1 top-1/2 hidden -translate-y-1/2 font-display text-2xl font-extrabold text-gold md:block">+</span>}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl bg-gradient-to-r from-indigo to-magenta p-4 text-center font-display text-lg font-bold text-white">
          = an agent. The brain is rented; <span className="text-gold">the manuals are yours.</span> That’s why we build Skills.
        </div>
        <SayThis className="mt-5">
          “A chatbot is like a knowledgeable friend on the phone: good advice, but you do the work. An agent is like a capable new employee: you give it a goal, and it plans, opens your systems, checks its work and asks you before anything risky. It needs five things: a brain, hands, manuals, memory and a rhythm. The brain you rent from OpenAI, Google, Meta or Anthropic. <b>The manuals, your Skills, are the part only you can build.</b>”
        </SayThis>
      </div>
    </section>
  );
}
