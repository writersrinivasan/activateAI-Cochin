"use client";
import { useEffect, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Smartphone, Server, Brain, Database, Bot, Users, ClipboardList, MapPin } from "lucide-react";
import { STATIONS, STORY, ZONES } from "./data";
import { ICONS, SayThis, SectionHead } from "./shared";

const PLACES = [
  { id: "phone", label: "Owner’s phone", icon: Smartphone },
  { id: "office", label: "Agent’s office (server)", icon: Server },
  { id: "brain", label: "AI brain (cloud)", icon: Brain },
  { id: "systems", label: "Your systems & documents", icon: Database },
  { id: "colleague", label: "Colleague agent", icon: Bot },
  { id: "customers", label: "Customers", icon: Users },
];
const PLACE_OF: Record<string, string> = {
  trigger: "phone", gate: "office", understand: "brain", plan: "brain", skill: "office", memory: "office", rag: "systems",
  mcp: "systems", team: "colleague", check: "office", human: "phone", act: "customers", learn: "office",
};

const W = 1300, H = 230;
const PTS = STATIONS.map((_, i) => ({ x: 60 + (i * (W - 120)) / (STATIONS.length - 1), y: 112 + 48 * Math.sin(i * 0.95) }));
const PATH = PTS.reduce((d, p, i) => {
  if (!i) return `M${p.x} ${p.y}`;
  const q = PTS[i - 1], dx = (p.x - q.x) / 2;
  return `${d} C${q.x + dx} ${q.y} ${p.x - dx} ${p.y} ${p.x} ${p.y}`;
}, "");

function wrap(t: string): [string, string] {
  const w = t.split(" ");
  if (t.length <= 14) return [t, ""];
  const half = Math.ceil(w.length / 2);
  return [w.slice(0, half).join(" "), w.slice(half).join(" ")];
}

export function Journey() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setI((x) => { if (x >= STATIONS.length - 1) { setPlay(false); return x; } return x + 1; }), 3800);
    return () => clearInterval(t);
  }, [play]);

  const s = STATIONS[i];
  const Z = ZONES[s.zone];
  const Icon = ICONS[s.icon];
  const place = PLACE_OF[s.id];

  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead id="journey" eyebrow="Chapter 2 · The journey" color="#0e9f8e" title="Where it starts, where it travels," accent="where it ends." sub="Follow one real request through all 13 stops. The same journey happens whether the agent is helping a hospital, a resort or a spice trader." mins={9} />

        {/* The story */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto]">
          <div className="card flex flex-wrap items-center gap-4 p-4">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366] text-white"><Smartphone /></span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-ink-2">{STORY.who} · {STORY.channel} · {STORY.time}</p>
              <p className="mt-0.5 font-display text-lg font-bold">“{STORY.message}”</p>
            </div>
          </div>
          <div className="card flex items-center gap-2 p-3">
            <button onClick={() => { setPlay(false); setI((x) => Math.max(0, x - 1)); }} className="grid h-11 w-11 place-items-center rounded-xl bg-cream hover:bg-gold-50" aria-label="Previous stop"><ChevronLeft /></button>
            <button onClick={() => { if (i === STATIONS.length - 1) setI(0); setPlay(!play); }} className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal px-5 font-bold text-white">{play ? <Pause size={18} /> : <Play size={18} />} {play ? "Pause" : "Play journey"}</button>
            <button onClick={() => { setPlay(false); setI((x) => Math.min(STATIONS.length - 1, x + 1)); }} className="grid h-11 w-11 place-items-center rounded-xl bg-cream hover:bg-gold-50" aria-label="Next stop"><ChevronRight /></button>
            <button onClick={() => { setPlay(false); setI(0); }} className="grid h-11 w-11 place-items-center rounded-xl bg-cream hover:bg-gold-50" aria-label="Restart"><RotateCcw size={18} /></button>
          </div>
        </div>

        {/* River map */}
        <div className="card mt-4 overflow-x-auto p-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="min-w-[900px] w-full" role="img" aria-label="Journey map of an agent request with 13 stops">
            {/* zone bands */}
            {(Object.keys(ZONES) as (keyof typeof ZONES)[]).map((z) => {
              const idx = STATIONS.map((st, k) => (st.zone === z ? k : -1)).filter((k) => k >= 0);
              const x1 = PTS[idx[0]].x - 44, x2 = PTS[idx[idx.length - 1]].x + 44;
              return (
                <g key={z}>
                  <rect x={x1} y={8} width={x2 - x1} height={22} rx={11} fill={ZONES[z].tint} />
                  <text x={(x1 + x2) / 2} y={23} textAnchor="middle" fontSize="12" fontWeight="800" fill={ZONES[z].color}>{ZONES[z].label.toUpperCase()}</text>
                </g>
              );
            })}
            <path d={PATH} fill="none" stroke="#cdeee9" strokeWidth={16} strokeLinecap="round" />
            <path d={PATH} fill="none" stroke="#0e9f8e" strokeWidth={2.5} className="flow" opacity={0.7} />
            {STATIONS.map((st, k) => {
              const p = PTS[k], on = k === i, past = k < i, z = ZONES[st.zone];
              const [l1, l2] = wrap(st.title);
              return (
                <g key={st.id} onClick={() => { setPlay(false); setI(k); }} className="cursor-pointer">
                  <circle cx={p.x} cy={p.y} r={on ? 22 : 17} fill={on ? z.color : past ? z.tint : "#fff"} stroke={z.color} strokeWidth={2.5} style={{ transition: "all .3s" }} />
                  <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={on ? 15 : 13} fontWeight="800" fill={on ? "#fff" : z.color}>{st.n}</text>
                  <text x={p.x} y={p.y + (p.y > 112 ? -32 : 40)} textAnchor="middle" fontSize="11.5" fontWeight={on ? 800 : 600} fill={on ? "#0f1b2d" : "#3a4660"}>
                    <tspan x={p.x} dy={p.y > 112 && l2 ? -13 : 0}>{l1}</tspan>
                    {l2 && <tspan x={p.x} dy={13}>{l2}</tspan>}
                  </text>
                </g>
              );
            })}
            {/* the boat = the request */}
            <g style={{ transform: `translate(${PTS[i].x}px, ${PTS[i].y > 112 ? PTS[i].y + 38 : PTS[i].y - 30}px)`, transition: "transform .6s cubic-bezier(.4,1.6,.6,1)" }}>
              <path d="M-16 0 L16 0 Q18 -2 22 -10 Q20 4 14 6 L-12 6 Q-16 4 -16 0Z" fill="#0f1b2d" />
              <circle cx={0} cy={-5} r={3.5} fill="#d4a017" />
            </g>
          </svg>
        </div>

        {/* Where is it now? */}
        <div className="mt-4 grid grid-cols-3 gap-2 md:grid-cols-6">
          {PLACES.map(({ id, label, icon: PIcon }) => {
            const on = place === id;
            return (
              <div key={id} className={`flex items-center gap-2 rounded-xl border p-2.5 text-[12.5px] font-semibold transition ${on ? "border-transparent bg-ink text-white shadow-lg" : "border-line bg-white text-ink-2"}`}>
                <PIcon size={18} className={on ? "text-gold" : ""} />
                <span className="leading-tight">{label}</span>
                {on && <MapPin size={14} className="ml-auto text-gold bob" />}
              </div>
            );
          })}
        </div>

        {/* Detail + job card */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <div key={s.id} className="card rise overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 text-white" style={{ background: Z.color }}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20"><Icon size={24} /></span>
              <div>
                <p className="eyebrow opacity-80">Stop {s.n} of {STATIONS.length} · {Z.label}</p>
                <h3 className="font-display text-2xl font-extrabold">{s.title}</h3>
              </div>
            </div>
            <div className="space-y-4 p-6">
              <p className="font-display text-xl font-bold leading-snug">{s.oneLine}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-gold-50 p-3.5"><p className="eyebrow text-[#9a7410]">Everyday picture</p><p className="mt-1 text-[14px]">{s.picture}</p></div>
                <div className="rounded-xl bg-cream p-3.5"><p className="eyebrow text-ink-2">Where it is</p><p className="mt-1 text-[14px]">{s.where}</p></div>
              </div>
              <div className="rounded-xl border border-indigo/20 bg-indigo-50 p-3.5"><p className="eyebrow text-indigo">What engineers call it</p><p className="mt-1 font-mono text-[12.5px] text-ink">{s.tech}</p></div>
              <SayThis>“{s.say}”</SayThis>
            </div>
          </div>

          {/* Job card = state */}
          <div className="card flex flex-col p-5">
            <div className="flex items-center gap-2"><ClipboardList className="text-teal" /><h3 className="font-display text-lg font-extrabold">The job card travels with it</h3></div>
            <p className="mt-1 text-[13px] text-ink-2">Every stop adds one line. Engineers call this the <b>state</b>; it is how every step knows what happened before.</p>
            <div className="mt-3 flex-1 rounded-xl bg-[repeating-linear-gradient(#fff,#fff_31px,#e8e1d0_32px)] p-3 ring-1 ring-line">
              {STATIONS.slice(0, i + 1).map((st, k) => (
                <div key={st.id} className={`flex gap-2 py-1 text-[12.5px] leading-[22px] ${k === i ? "rise" : ""}`}>
                  <span className="w-5 shrink-0 text-right font-mono text-[11px] font-bold" style={{ color: ZONES[st.zone].color }}>{st.n}</span>
                  <b className="w-24 shrink-0">{st.card[0]}</b>
                  <span className={k === i ? "rounded bg-gold-50 px-1 font-semibold" : "text-ink-2"}>{st.card[1]}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream"><div className="h-full rounded-full bg-gradient-to-r from-indigo via-teal to-leaf transition-all duration-500" style={{ width: `${((i + 1) / STATIONS.length) * 100}%` }} /></div>
            <p className="mt-1 text-right font-mono text-[11px] text-ink-2">≈ 5 minutes end-to-end, incl. human approval</p>
          </div>
        </div>
      </div>
    </section>
  );
}
