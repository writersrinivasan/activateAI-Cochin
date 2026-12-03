"use client";
import { useEffect, useState } from "react";
import { Bot, UserCheck, Play, Pause, Lightbulb, Briefcase } from "lucide-react";
import { CHANNELS, TEAM, CAREER, SAFETY } from "./data";
import { ICONS, SayThis, SectionHead } from "./shared";

/* ---------------- How agents talk ---------------- */
export function Channels() {
  const [sel, setSel] = useState(0);
  const [tech, setTech] = useState(false);
  const c = CHANNELS[sel];
  const R = 150, cx = 220, cy = 190;
  return (
    <section className="section bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead id="talk" eyebrow="Chapter 3 · How it communicates" color="#d4a017" title="Six conversations," accent="six kinds of messages." sub="An agent is mostly a good communicator. It talks to people, to its brain, to your systems, to other agents, to its memory, and to the person who approves." mins={3} />
        <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_1.1fr]">
          <svg viewBox="0 0 440 380" className="mx-auto w-full max-w-[520px]" role="img" aria-label="Agent at the centre with six communication channels">
            {CHANNELS.map((ch, k) => {
              const a = (k / CHANNELS.length) * Math.PI * 2 - Math.PI / 2;
              const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
              const on = k === sel;
              return (
                <g key={ch.id} onClick={() => setSel(k)} className="cursor-pointer">
                  <line x1={cx} y1={cy} x2={x} y2={y} stroke={on ? ch.color : "#e8e1d0"} strokeWidth={on ? 4 : 2} className={on ? "flow" : ""} />
                  <circle cx={x} cy={y} r={on ? 42 : 36} fill={on ? ch.color : "#fff"} stroke={ch.color} strokeWidth={2.5} style={{ transition: "all .25s" }} />
                  <text x={x} y={y - 2} textAnchor="middle" fontSize="12" fontWeight="800" fill={on ? "#fff" : "#0f1b2d"}>{ch.id === "h2a" ? "You" : ch.id === "a2a" ? "Other agent" : ch.to}</text>
                  <text x={x} y={y + 13} textAnchor="middle" fontSize="9.5" fill={on ? "#fff" : "#6b7280"}>{k + 1}</text>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={50} fill="#0f1b2d" />
            <text x={cx} y={cy + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">Agent</text>
          </svg>

          <div>
            <div className="flex flex-wrap gap-2">
              {CHANNELS.map((ch, k) => (
                <button key={ch.id} onClick={() => setSel(k)} className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${k === sel ? "text-white shadow" : "bg-cream text-ink-2"}`} style={k === sel ? { background: ch.color } : {}}>
                  {k + 1}. {ch.from} ↔ {ch.to}
                </button>
              ))}
            </div>
            <div key={c.id} className="card rise mt-4 overflow-hidden">
              <div className="px-6 py-4 text-white" style={{ background: c.color }}>
                <p className="eyebrow opacity-85">{c.from} ↔ {c.to}</p>
                <h3 className="font-display text-2xl font-extrabold">{c.name}</h3>
              </div>
              <div className="space-y-3 p-6">
                <p className="text-[15px]"><b>Everyday picture:</b> {c.picture}</p>
                <p className="text-[13px] text-ink-2"><b className="text-ink">Technical name:</b> <span className="font-mono">{c.tech}</span></p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-ink-2">Show message as:</span>
                  <div className="inline-flex rounded-full bg-cream p-1">
                    <button onClick={() => setTech(false)} className={`rounded-full px-3 py-1 text-xs font-bold ${!tech ? "bg-white shadow" : "text-ink-2"}`}>Plain English</button>
                    <button onClick={() => setTech(true)} className={`rounded-full px-3 py-1 text-xs font-bold ${tech ? "bg-ink text-white shadow" : "text-ink-2"}`}>What the machine sees</button>
                  </div>
                </div>
                {tech ? (
                  <pre className="rise overflow-x-auto rounded-xl bg-ink p-4 font-mono text-[12px] leading-relaxed text-white/85">{c.techMsg}</pre>
                ) : (
                  <div className="rise rounded-xl rounded-tl-sm bg-gold-50 p-4 text-[15px] font-medium">{c.plain}</div>
                )}
              </div>
            </div>
          </div>
        </div>
        <SayThis className="mt-6">
          “Here’s the simple truth: an agent is a communicator. It speaks plain language with you, writes notes to its AI brain, fills in standard forms to talk to your accounting system (that standard is called MCP), hands task cards to other agents (called A2A), keeps a job card and diary, and slides a ‘sign here’ slip to the boss. <b>If you understand these six conversations, you understand agentic AI.</b>” <i>(Toggle ‘What the machine sees’ once for the tech folks.)</i>
        </SayThis>
      </div>
    </section>
  );
}

/* ---------------- Agents as a team ---------------- */
export function TeamRelay() {
  const [k, setK] = useState(-1);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setK((x) => { if (x >= TEAM.steps.length - 1) { setPlay(false); return x; } return x + 1; }), 1700);
    return () => clearInterval(t);
  }, [play]);

  const P = { lead: { x: 300, y: 70 }, human: { x: 540, y: 70 }, 0: { x: 110, y: 250 }, 1: { x: 300, y: 250 }, 2: { x: 490, y: 250 } } as Record<string, { x: number; y: number }>;
  const step = k >= 0 ? TEAM.steps[k] : null;
  const A = step ? P[String(step.from)] : null, B = step ? P[String(step.to)] : null;

  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead id="team" eyebrow="Chapter 4 · Agents as a team" color="#7b3fe4" title="Sometimes one agent" accent="leads a small team." sub="Like a Kerala wedding coordinator who calls the caterer, the decorator and the photographer, then reports back to the family." mins={2} />
        <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="card p-4">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[#7b3fe4]">Message relay</p>
              <button onClick={() => { if (k >= TEAM.steps.length - 1) setK(-1); setPlay(!play); }} className="inline-flex items-center gap-1.5 rounded-full bg-[#7b3fe4] px-4 py-1.5 text-sm font-bold text-white">{play ? <Pause size={14} /> : <Play size={14} />}{play ? "Pause" : "Play relay"}</button>
            </div>
            <svg viewBox="0 0 620 330" className="mt-2 w-full" role="img" aria-label="Coordinator agent delegating to three specialist agents">
              {[0, 1, 2].map((m) => <line key={m} x1={300} y1={95} x2={P[m].x} y2={225} stroke="#e8e1d0" strokeWidth={2} />)}
              <line x1={345} y1={70} x2={495} y2={70} stroke="#e8e1d0" strokeWidth={2} />
              {A && B && <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#7b3fe4" strokeWidth={4} className="flow" />}
              <g>
                <rect x={220} y={40} width={160} height={60} rx={16} fill="#0f1b2d" />
                <text x={300} y={66} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">👑 {TEAM.lead.name}</text>
                <text x={300} y={84} textAnchor="middle" fontSize="9.5" fill="#d4a017">owns the goal</text>
              </g>
              <g>
                <rect x={490} y={45} width={110} height={50} rx={14} fill={step?.to === "human" ? "#e0452b" : "#fff"} stroke="#e0452b" strokeWidth={2} />
                <text x={545} y={75} textAnchor="middle" fontSize="12" fontWeight="800" fill={step?.to === "human" ? "#fff" : "#e0452b"}>🧑 Owner</text>
              </g>
              {TEAM.members.map((m, idx) => {
                const on = step && (step.to === idx || step.from === idx);
                return (
                  <g key={m.name}>
                    <rect x={P[idx].x - 90} y={225} width={180} height={70} rx={16} fill={on ? m.color : "#fff"} stroke={m.color} strokeWidth={2.5} style={{ transition: "all .25s" }} />
                    <text x={P[idx].x} y={252} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={on ? "#fff" : "#0f1b2d"}>{m.name}</text>
                    <text x={P[idx].x} y={270} textAnchor="middle" fontSize="9" fill={on ? "#fff" : "#6b7280"}>Skill: {m.skill}</text>
                  </g>
                );
              })}
              {step && A && B && (
                <g key={k} className="rise">
                  <rect x={(A.x + B.x) / 2 - 130} y={(A.y + B.y) / 2 - 16} width={260} height={30} rx={15} fill="#fbf1d4" stroke="#d4a017" />
                  <text x={(A.x + B.x) / 2} y={(A.y + B.y) / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f1b2d">✉ {step.msg}</text>
                </g>
              )}
            </svg>
            <div className="mt-1 flex gap-1">{TEAM.steps.map((_, s) => <span key={s} className={`h-1.5 flex-1 rounded-full ${s <= k ? "bg-[#7b3fe4]" : "bg-cream"}`} />)}</div>
          </div>
          <div className="space-y-3">
            {TEAM.members.map((m) => {
              const I = ICONS[m.icon];
              return (
                <div key={m.name} className="card flex items-start gap-3 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: m.color }}><I size={18} /></span>
                  <div><b className="font-display">{m.name}</b><p className="text-sm text-ink-2">{m.role}</p></div>
                </div>
              );
            })}
            <div className="card border-gold/50 bg-gold-50 p-4">
              <div className="flex items-center gap-2 text-[#9a7410]"><Lightbulb size={18} /><b>Rule of thumb</b></div>
              <p className="mt-1 text-sm">Start with <b>one agent + Skills</b>. Add a team only when work can run <b>in parallel</b>, needs <b>separate permissions</b>, or comes from <b>another vendor’s agent</b>. More agents means more cost and more to govern.</p>
            </div>
          </div>
        </div>
        <SayThis className="mt-6">
          “For bigger jobs, one agent acts like a wedding coordinator. It doesn’t cook the sadya itself; it calls the specialists, collects their answers and comes back to the family for the final yes. Each specialist carries its own Skill. But my advice to you is: <b>don’t start with a team. Start with one agent and good Skills.</b> Hire more ‘agents’ only when the work truly needs it.”
        </SayThis>
      </div>
    </section>
  );
}

/* ---------------- An agent's career ---------------- */
export function Career() {
  const [sel, setSel] = useState(0);
  const c = CAREER[sel];
  const R = 150, cx = 200, cy = 200;
  const colors = ["#3b3fd8", "#e0452b", "#d4a017", "#d6287f", "#7b3fe4", "#2e9e4f", "#0e9f8e", "#0f1b2d"];
  return (
    <section className="section bg-white">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead id="career" eyebrow="Chapter 5 · The life cycle in your company" color="#2e9e4f" title="An agent’s life is like" accent="an employee’s career." sub="From the day you spot the job to the day you retire it. Every CXO already knows this cycle; only the words change." mins={3} />
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[440px_1fr]">
          <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-[440px]" role="img" aria-label="Eight-stage agent lifecycle wheel">
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="#e8e1d0" strokeWidth={22} />
            <circle cx={cx} cy={cy} r={R} fill="none" stroke="#2e9e4f" strokeWidth={3} strokeDasharray="6 8" className="flow" />
            {CAREER.map((s, k) => {
              const a = (k / CAREER.length) * Math.PI * 2 - Math.PI / 2;
              const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
              const on = k === sel;
              return (
                <g key={s.n} onClick={() => setSel(k)} className="cursor-pointer">
                  <circle cx={x} cy={y} r={on ? 32 : 26} fill={on ? colors[k] : "#fff"} stroke={colors[k]} strokeWidth={3} style={{ transition: "all .25s" }} />
                  <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill={on ? "#fff" : colors[k]}>{s.n}</text>
                </g>
              );
            })}
            <text x={cx} y={cy - 12} textAnchor="middle" fontSize="13" fontWeight="700" fill="#6b7280">Stage {c.n}</text>
            <text x={cx} y={cy + 14} textAnchor="middle" fontSize="21" fontWeight="800" fill="#0f1b2d">{c.title}</text>
          </svg>
          <div>
            <div key={c.n} className="card rise overflow-hidden">
              <div className="grid sm:grid-cols-2">
                <div className="bg-cream p-6">
                  <div className="flex items-center gap-2 text-ink-2"><Briefcase size={18} /><span className="eyebrow">For a new employee</span></div>
                  <p className="mt-2 font-display text-2xl font-extrabold">{c.hr}</p>
                </div>
                <div className="p-6 text-white" style={{ background: colors[sel] }}>
                  <div className="flex items-center gap-2"><Bot size={18} /><span className="eyebrow opacity-85">For an AI agent</span></div>
                  <p className="mt-2 text-[16px] font-semibold leading-snug">{c.agent}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t border-line px-6 py-3 text-sm"><UserCheck size={16} className="text-leaf" /> Who owns this stage: <b>{c.who}</b></div>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {CAREER.map((s, k) => {
                const I = ICONS[s.icon];
                return (
                  <button key={s.n} onClick={() => setSel(k)} className={`flex flex-col items-center rounded-xl border p-2.5 text-center text-[11.5px] font-bold transition ${k === sel ? "border-transparent text-white shadow" : "border-line bg-white text-ink-2 hover:bg-cream"}`} style={k === sel ? { background: colors[k] } : {}}>
                    <I size={18} /><span className="mt-1 leading-tight">{s.n}. {s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <h3 className="mt-14 font-display text-2xl font-extrabold">Safety nets at every stage</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SAFETY.map((s) => {
            const I = ICONS[s.icon];
            return (
              <div key={s.risk} className="card flex items-start gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-theyyam-50 text-theyyam"><I size={18} /></span>
                <div><p className="text-[13px] font-semibold text-theyyam">Worry: {s.risk}</p><p className="mt-0.5 font-display font-bold leading-snug">{s.net}</p></div>
              </div>
            );
          })}
        </div>
        <SayThis className="mt-6">
          “You already know how to run an agent project. You do it every time you hire someone. Write the job description, train them with a manual, give them limited system access, test them on probation, let them work under a senior, confirm them, review them monthly, and promote or let them go. <b>Replace ‘training manual’ with ‘Skill’ and you have the whole agent life cycle.</b> And every worry you have (mistakes, wrong actions, data leaks, cost) has a safety net you can ask your team about on Monday.”
        </SayThis>
      </div>
    </section>
  );
}
