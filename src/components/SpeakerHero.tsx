import Image from "next/image";
import { Briefcase, GraduationCap, Users, BookOpen, Building2, Rocket, MapPin, CalendarDays, Link2, Globe, Mail } from "lucide-react";

const METRICS = [
  { v: "25+", l: "Years in software engineering", icon: Briefcase, c: "bg-indigo text-white" },
  { v: "40,000+", l: "Professionals trained", icon: Users, c: "bg-teal text-white" },
  { v: "50,000+", l: "Students trained", icon: GraduationCap, c: "bg-magenta text-white" },
  { v: "1,000+", l: "Educators trained", icon: Building2, c: "bg-gold text-ink" },
  { v: "5", l: "Published books (Tamil)", icon: BookOpen, c: "bg-theyyam text-white" },
  { v: "2021", l: "Founded One Yoto: Agentic AI products", icon: Rocket, c: "bg-leaf text-white" },
];

const CAREER = ["TCS", "Accenture", "Infosys", "Thomson Reuters", "Truven Health (IBM Watson Health)", "IBM", "Career Mudhra (Founder)", "One Yoto (Founder)"];

const TOUR = [
  { city: "Chennai", note: "Edition 1", done: true },
  { city: "Jaipur", note: "Edition 2", done: true },
  { city: "Cochin", note: "16 Dec 2026 · Today", done: false },
];

export function SpeakerHero() {
  return (
    <header id="top" className="relative overflow-hidden">
      <div className="kasavu-border" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-teal/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-60 h-[420px] w-[420px] rounded-full bg-magenta/10 blur-3xl" />

      <section id="speaker" className="section relative mx-auto max-w-7xl px-5 !pt-14">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow rounded-full bg-ink px-3 py-1 text-white">HP Connect · Activate AI</span>
          <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1 text-ink"><MapPin size={13} /> Cochin · Edition 3</span>
          <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-teal"><CalendarDays size={13} /> 16 December 2026</span>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="eyebrow text-teal">Your guide for today</p>
            <h1 className="mt-2 font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
              Srinivasan <span className="text-grad">Ramanujam</span>
            </h1>
            <p className="mt-4 text-lg font-semibold text-ink-2 md:text-xl">
              Founder, One Yoto: An Agentic AI Product Development Company <span className="text-gold">·</span> GenAI & Agentic AI Consultant
            </p>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
              Software engineer turned AI product builder and educator. He designs and ships production Agentic AI systems (multi-agent LangGraph pipelines, RAG, enterprise search) and trains the teams that run them. His thesis: <b className="text-ink">most AI projects fail on execution, not technology.</b>
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              <a className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-semibold hover:border-indigo" href="https://www.oneyoto.in" target="_blank" rel="noreferrer"><Globe size={15} /> oneyoto.in</a>
              <a className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-semibold hover:border-indigo" href="https://linkedin.com/in/writersrinivasan" target="_blank" rel="noreferrer"><Link2 size={15} /> writersrinivasan</a>
              <a className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-semibold hover:border-indigo" href="mailto:srinivasan@oneyoto.in"><Mail size={15} /> srinivasan@oneyoto.in</a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[380px]">
            <div className="absolute inset-[-4%] rounded-full bg-gradient-to-br from-gold via-theyyam to-magenta" />
            <div className="absolute -right-2 top-4 h-16 w-16 rounded-full bg-teal bob" />
            <div className="absolute -left-3 bottom-10 h-10 w-10 rounded-full bg-indigo bob" style={{ animationDelay: ".6s" }} />
            <Image src="/brand/srinivasan.png" alt="Srinivasan Ramanujam" fill sizes="380px" className="rounded-full border-[6px] border-cream object-cover" priority />
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-xl bg-ink px-4 py-2 font-display text-sm font-bold text-white shadow-lg">Builder · Architect · Educator</span>
          </div>
        </div>

        {/* Key metrics infographic */}
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {METRICS.map(({ v, l, icon: Icon, c }) => (
            <div key={l} className="card group p-4 transition hover:-translate-y-1">
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${c}`}><Icon size={18} /></span>
              <div className="mt-3 font-display text-3xl font-extrabold tracking-tight">{v}</div>
              <div className="mt-1 text-[13px] font-medium leading-snug text-ink-2">{l}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-5">
            <p className="eyebrow text-indigo">Career path · 25 years</p>
            <ol className="mt-3 flex flex-wrap items-center gap-y-2 text-sm font-semibold">
              {CAREER.map((c, i) => (
                <li key={c} className="flex items-center">
                  <span className={`rounded-lg px-2.5 py-1 ${i >= CAREER.length - 2 ? "bg-gold-50 text-ink" : "bg-cream text-ink-2"}`}>{c}</span>
                  {i < CAREER.length - 1 && <span className="mx-1.5 text-gold">→</span>}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-ink-2">Clinical & healthcare data systems → enterprise delivery → ed-tech at scale → Agentic AI products. <b className="text-ink">Both lenses in the room: architect and instructional designer.</b></p>
          </div>
          <div className="card p-5">
            <p className="eyebrow text-magenta">Activate AI · The South-to-North-to-South tour</p>
            <div className="mt-4 flex items-center">
              {TOUR.map((t, i) => (
                <div key={t.city} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center text-center">
                    <span className={`grid h-11 w-11 place-items-center rounded-full font-display font-extrabold ${t.done ? "bg-teal text-white" : "bg-theyyam text-white pulse"}`}>{i + 1}</span>
                    <span className="mt-1.5 font-display font-bold">{t.city}</span>
                    <span className="text-[11px] text-ink-2">{t.note}</span>
                  </div>
                  {i < TOUR.length - 1 && <div className="mx-1 mb-8 h-1 flex-1 rounded-full bg-gradient-to-r from-teal to-gold" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
