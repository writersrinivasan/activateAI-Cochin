"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Maximize, StickyNote, ExternalLink, Smartphone, Bot, MessageSquare } from "lucide-react";
import { STATIONS, STORY, ZONES, CHANNELS, TEAM, CAREER, SAFETY, RUN_SHEET } from "./data";
import { ICONS } from "./shared";

type Slide = { seg: number; render: () => React.ReactNode; say: string; link?: { href: string; label: string } };

const KEY_START = "vallam.stage.start";
const KEY_PAUSED = "vallam.stage.paused";
const fmt = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, "0")}`;

function useTimer() {
  const [now, setNow] = useState(() => Date.now());
  const [start, setStart] = useState<number | null>(null);
  const [paused, setPaused] = useState<number | null>(null);
  useEffect(() => {
    const s = localStorage.getItem(KEY_START), p = localStorage.getItem(KEY_PAUSED);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore persisted timer once
    if (s) setStart(Number(s));
    if (p) setPaused(Number(p));
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);
  const elapsed = start ? ((paused ?? now) - start) / 1000 : 0;
  const toggle = () => {
    if (!start) { const s = Date.now(); setStart(s); localStorage.setItem(KEY_START, String(s)); return; }
    if (paused) { const s = start + (Date.now() - paused); setStart(s); setPaused(null); localStorage.setItem(KEY_START, String(s)); localStorage.removeItem(KEY_PAUSED); }
    else { const p = Date.now(); setPaused(p); localStorage.setItem(KEY_PAUSED, String(p)); }
  };
  const reset = () => { setStart(null); setPaused(null); localStorage.removeItem(KEY_START); localStorage.removeItem(KEY_PAUSED); };
  return { elapsed, running: !!start && !paused, started: !!start, toggle, reset };
}

export function StageMode({ onClose }: { onClose: () => void }) {
  const slides = useMemo<Slide[]>(() => buildSlides(), []);
  const [i, setI] = useState(0);
  const [notes, setNotes] = useState(true);
  const timer = useTimer();
  const go = useCallback((d: number) => setI((x) => Math.min(slides.length - 1, Math.max(0, x + d))), [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
      else if (e.key === "Escape") onClose();
      else if (e.key.toLowerCase() === "n") setNotes((n) => !n);
      else if (e.key.toLowerCase() === "t") timer.toggle();
      else if (e.key.toLowerCase() === "f") document.documentElement.requestFullscreen?.();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [go, onClose, timer]);

  const s = slides[i];
  const seg = RUN_SHEET[s.seg];
  const segEnd = (seg.start + seg.mins) * 60;
  const behind = timer.started && timer.elapsed > segEnd;
  const early = timer.started && timer.elapsed < seg.start * 60 - 30;

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-cream">
      <div className="kasavu-border" />
      {/* top bar */}
      <div className="flex items-center gap-3 border-b border-line bg-white px-5 py-2.5">
        <span className="h-3 w-3 rounded-full" style={{ background: seg.color }} />
        <span className="text-sm font-bold">{seg.title}</span>
        <span className="hidden font-mono text-xs text-ink-2 md:inline">planned {fmt(seg.start * 60)}–{fmt(segEnd)}</span>
        <div className="ml-auto flex items-center gap-2">
          <span className={`rounded-lg px-3 py-1 font-mono text-lg font-extrabold ${behind ? "bg-theyyam text-white" : early ? "bg-gold-50 text-[#9a7410]" : "bg-ink text-white"}`}>
            {fmt(timer.elapsed)} <span className="text-xs opacity-70">/ 30:00</span>
          </span>
          {behind && <span className="hidden text-xs font-bold text-theyyam md:inline">behind by {fmt(timer.elapsed - segEnd)}</span>}
          <button onClick={timer.toggle} className="grid h-9 w-9 place-items-center rounded-lg bg-cream" title="Start/pause timer (T)">{timer.running ? <Pause size={16} /> : <Play size={16} />}</button>
          <button onClick={timer.reset} className="grid h-9 w-9 place-items-center rounded-lg bg-cream" title="Reset timer"><RotateCcw size={16} /></button>
          <button onClick={() => setNotes(!notes)} className={`grid h-9 w-9 place-items-center rounded-lg ${notes ? "bg-theyyam-50 text-theyyam" : "bg-cream"}`} title="Speaker notes (N)"><StickyNote size={16} /></button>
          <button onClick={() => document.documentElement.requestFullscreen?.()} className="grid h-9 w-9 place-items-center rounded-lg bg-cream" title="Full screen (F)"><Maximize size={16} /></button>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-white" title="Exit (Esc)"><X size={16} /></button>
        </div>
      </div>

      {/* slide */}
      <div className="relative flex-1 overflow-y-auto">
        <div key={i} className="rise mx-auto flex min-h-full max-w-6xl flex-col justify-center px-8 py-8">{s.render()}</div>
      </div>

      {/* notes + nav */}
      {notes && (
        <div className="border-t-2 border-dashed border-theyyam/40 bg-theyyam-50 px-6 py-3 text-[15px] leading-relaxed">
          <b className="eyebrow mr-2 text-theyyam">Say this</b>{s.say}
          {s.link && <a href={s.link.href} target="_blank" rel="noreferrer" className="ml-3 inline-flex items-center gap-1 rounded-lg bg-ink px-3 py-1 text-xs font-bold text-white">{s.link.label} <ExternalLink size={12} /></a>}
        </div>
      )}
      <div className="flex items-center gap-3 bg-white px-5 py-2.5">
        <button onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-xl bg-cream" aria-label="Previous slide"><ChevronLeft /></button>
        <div className="flex flex-1 gap-1">
          {slides.map((sl, k) => (
            <button key={k} onClick={() => setI(k)} className="h-2 flex-1 rounded-full transition" style={{ background: k <= i ? RUN_SHEET[sl.seg].color : "#e8e1d0", opacity: k === i ? 1 : 0.75 }} aria-label={`Slide ${k + 1}`} />
          ))}
        </div>
        <span className="font-mono text-xs text-ink-2">{i + 1}/{slides.length}</span>
        <button onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-xl bg-indigo text-white" aria-label="Next slide"><ChevronRight /></button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
function Big({ eyebrow, title, color = "#3b3fd8", children }: { eyebrow: string; title: React.ReactNode; color?: string; children?: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-base" style={{ color }}>{eyebrow}</p>
      <h2 className="mt-2 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}

function buildSlides(): Slide[] {
  const slides: Slide[] = [];

  slides.push({
    seg: 1,
    say: "Today we follow one ordinary business question from the moment it’s typed to the moment it’s done, and you’ll see exactly what an ‘agent’ is.",
    render: () => (
      <Big eyebrow="Activate AI · Cochin · Life of an Agent" title={<>From one message <span className="text-grad">to a finished job.</span></>}>
        <div className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-line">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#25D366] text-white"><Smartphone size={30} /></span>
          <div><p className="text-ink-2">{STORY.who} · {STORY.time}</p><p className="font-display text-3xl font-bold">“{STORY.message}”</p></div>
        </div>
      </Big>
    ),
  });

  slides.push({
    seg: 1,
    say: "A chatbot gives advice and you do the work. An agent takes the goal, plans, uses your systems, checks, and asks before acting. Brain + hands + manuals + memory + rhythm. The brain is rented; the manuals are yours.",
    render: () => (
      <Big eyebrow="Chapter 1" color="#d6287f" title={<>An assistant answers. <span className="text-magenta">An agent gets it done.</span></>}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-line"><MessageSquare /><p className="mt-2 font-display text-2xl font-bold">Chatbot</p><p className="mt-1 text-xl text-ink-2">“You should check your receivables report…”</p></div>
          <div className="rounded-3xl bg-leaf-50 p-6 ring-2 ring-leaf/40"><Bot className="text-leaf" /><p className="mt-2 font-display text-2xl font-bold">Agent</p><p className="mt-1 text-xl">“5 customers owe ₹58.6 lakh. 3 reminders drafted. <b>Approve?</b>”</p></div>
        </div>
        <p className="mt-6 text-center font-display text-2xl font-bold">🧠 Brain + ✋ Hands + 📘 Manuals + 📒 Memory + 🎵 Rhythm = <span className="text-indigo">Agent</span></p>
      </Big>
    ),
  });

  STATIONS.forEach((st) => {
    const Z = ZONES[st.zone];
    const I = ICONS[st.icon];
    slides.push({
      seg: 2,
      say: st.say,
      render: () => (
        <div>
          <div className="mb-6 flex gap-1">{STATIONS.map((x) => <span key={x.id} className="h-2.5 flex-1 rounded-full" style={{ background: x.n <= st.n ? ZONES[x.zone].color : "#e8e1d0" }} />)}</div>
          <div className="flex items-center gap-5">
            <span className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl text-white shadow-lg" style={{ background: Z.color }}><I size={46} /></span>
            <div>
              <p className="eyebrow text-base" style={{ color: Z.color }}>Stop {st.n} of {STATIONS.length} · {Z.label}</p>
              <h2 className="font-display text-5xl font-extrabold leading-tight md:text-6xl">{st.title}</h2>
            </div>
          </div>
          <p className="mt-6 font-display text-3xl font-bold leading-snug text-ink">{st.oneLine}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-gold-50 p-5"><p className="eyebrow text-[#9a7410]">Everyday picture</p><p className="mt-1 text-lg">{st.picture}</p></div>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-line"><p className="eyebrow text-ink-2">Where it is</p><p className="mt-1 text-lg">{st.where}</p></div>
            <div className="rounded-2xl bg-indigo-50 p-5"><p className="eyebrow text-indigo">Job card gets</p><p className="mt-1 text-lg"><b>{st.card[0]}:</b> {st.card[1]}</p></div>
          </div>
          <p className="mt-4 font-mono text-sm text-ink-2">Tech name: {st.tech}</p>
        </div>
      ),
    });
  });

  slides.push({
    seg: 3,
    say: "Let me show you this live, with the same journey on a real seafood export question. Watch it pick the Skill, call the systems, and pause for approval. Then I’ll ask it to write a wedding speech: there’s no Skill for that, and that gap is exactly what you’d fill.",
    link: { href: "/#studio", label: "Open live studio" },
    render: () => (
      <Big eyebrow="Live demo · 5 min" color="#e0452b" title={<>Now let’s watch it <span className="text-theyyam">for real.</span></>}>
        <div className="grid gap-4 md:grid-cols-3">
          {["1 · Pick a Kerala business", "2 · Watch the graph light up", "3 · Approve at the human gate"].map((t) => <div key={t} className="rounded-2xl bg-white p-6 font-display text-2xl font-bold ring-1 ring-line">{t}</div>)}
        </div>
        <a href="/#studio" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-theyyam px-6 py-4 text-xl font-bold text-white">Open the live agent studio <ExternalLink /></a>
      </Big>
    ),
  });

  slides.push({
    seg: 4,
    say: "An agent is a communicator. Six conversations: plain language with you, notes to its brain, standard forms to your systems (MCP), task cards to other agents (A2A), the job card and diary, and the ‘sign here’ slip for the boss.",
    render: () => (
      <Big eyebrow="Chapter 3 · How it communicates" color="#d4a017" title={<>Six conversations. <span className="text-gold">Six kinds of messages.</span></>}>
        <div className="grid gap-3 md:grid-cols-3">
          {CHANNELS.map((c, k) => (
            <div key={c.id} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full font-bold text-white" style={{ background: c.color }}>{k + 1}</span><b className="text-lg">{c.from} ↔ {c.to}</b></div>
              <p className="mt-2 font-display text-xl font-bold" style={{ color: c.color }}>{c.name}</p>
              <p className="mt-1 text-[15px] text-ink-2">{c.plain}</p>
            </div>
          ))}
        </div>
      </Big>
    ),
  });

  slides.push({
    seg: 5,
    say: "For bigger jobs, one agent coordinates specialists, like a wedding coordinator with the caterer and decorator. But start with one agent and good Skills; add a team only when work runs in parallel or needs separate permissions.",
    render: () => (
      <Big eyebrow="Chapter 4 · Agents as a team" color="#7b3fe4" title={<>One coordinator, <span style={{ color: "#7b3fe4" }}>a few specialists.</span></>}>
        <div className="mx-auto w-fit rounded-2xl bg-ink px-8 py-4 text-center font-display text-2xl font-bold text-white">👑 {TEAM.lead.name}</div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {TEAM.members.map((m) => <div key={m.name} className="rounded-2xl bg-white p-5 text-center ring-2" style={{ ["--tw-ring-color" as string]: m.color }}><b className="font-display text-xl">{m.name}</b><p className="mt-1 text-ink-2">{m.role}</p></div>)}
        </div>
        <p className="mt-6 rounded-2xl bg-gold-50 p-5 text-center text-xl"><b>Rule of thumb:</b> start with one agent + Skills. Add agents only when you must.</p>
      </Big>
    ),
  });

  slides.push({
    seg: 6,
    say: "You already know this life cycle. You run it every time you hire: job description, training manual, system access, probation, supervised work, confirmation, reviews, promotion or exit. Replace ‘training manual’ with ‘Skill’.",
    render: () => (
      <Big eyebrow="Chapter 5 · The life cycle" color="#2e9e4f" title={<>An agent’s life = <span className="text-leaf">an employee’s career.</span></>}>
        <div className="grid gap-2 md:grid-cols-4">
          {CAREER.map((c) => (
            <div key={c.n} className="rounded-2xl bg-white p-4 ring-1 ring-line">
              <p className="font-mono text-sm font-bold text-leaf">{c.n}. {c.title}</p>
              <p className="mt-1 font-display text-lg font-bold leading-snug">{c.hr}</p>
              <p className="mt-1 text-[13px] text-ink-2">{c.agent}</p>
            </div>
          ))}
        </div>
      </Big>
    ),
  });

  slides.push({
    seg: 6,
    say: "Every worry you have has a safety net. Ask your team on Monday: where is our gate check, our human approval, our read-only access, and our cost limit?",
    render: () => (
      <Big eyebrow="Safety nets" color="#e0452b" title={<>Every worry <span className="text-theyyam">has a net.</span></>}>
        <div className="grid gap-3 md:grid-cols-3">
          {SAFETY.map((s) => <div key={s.risk} className="rounded-2xl bg-white p-5 ring-1 ring-line"><p className="font-semibold text-theyyam">{s.risk}</p><p className="mt-1 font-display text-xl font-bold">{s.net}</p></div>)}
        </div>
      </Big>
    ),
  });

  slides.push({
    seg: 7,
    say: "My one ask: by Monday, pick one task your team explains again and again. Give it one owner. Write it as one Skill. Measure it for 30 days. That’s how you start, without building an agent. Questions?",
    link: { href: "/#playbook", label: "Open playbook" },
    render: () => (
      <Big eyebrow="Your Monday action" color="#0f1b2d" title={<>Don’t build agents. <span className="text-grad">Build Skills.</span></>}>
        <div className="grid gap-4 md:grid-cols-4">
          {[["1", "task", "you explain again and again"], ["1", "owner", "who knows it best"], ["1", "Skill", "written down as SKILL.md"], ["30", "days", "measure, improve, scale"]].map(([n, a, b]) => (
            <div key={a} className="rounded-3xl bg-white p-6 text-center ring-1 ring-line"><p className="font-display text-6xl font-extrabold text-indigo">{n}</p><p className="font-display text-2xl font-bold">{a}</p><p className="text-ink-2">{b}</p></div>
          ))}
        </div>
        <p className="mt-8 text-center text-lg text-ink-2">Srinivasan Ramanujam · One Yoto · srinivasan@oneyoto.in · Q&amp;A</p>
      </Big>
    ),
  });

  return slides;
}
