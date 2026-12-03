"use client";
import { useEffect, useState } from "react";
import { Presentation, Mic, MicOff, Keyboard } from "lucide-react";
import { PresenterCtx } from "./shared";
import { RunSheet, WhatIsAgent } from "./Intro";
import { Journey } from "./Journey";
import { Channels, TeamRelay, Career } from "./Talk";
import { StageMode } from "./StageMode";

export function LifecycleApp() {
  const [presenter, setPresenter] = useState(false);
  const [stage, setStage] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore preference once
    setPresenter(localStorage.getItem("vallam.presenter") === "1");
  }, []);
  const togglePresenter = () => { const v = !presenter; setPresenter(v); localStorage.setItem("vallam.presenter", v ? "1" : "0"); };

  return (
    <PresenterCtx.Provider value={{ on: presenter }}>
      <header className="relative overflow-hidden">
        <div className="kasavu-border" />
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-teal/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-32 top-40 h-[380px] w-[380px] rounded-full bg-gold/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow rounded-full bg-ink px-3 py-1 text-white">Activate AI · Cochin</span>
            <span className="eyebrow rounded-full bg-teal-50 px-3 py-1 text-teal">For everyone in the room: tech &amp; non-tech</span>
          </div>
          <h1 className="mt-5 max-w-5xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
            The life of an <span className="text-grad">AI agent.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-xl text-ink-2">
            Where it starts, where it travels, how it talks, and how it lives and grows inside your company. In plain words, with one Kerala business story from start to finish.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button onClick={() => setStage(true)} className="inline-flex items-center gap-2 rounded-2xl bg-indigo px-6 py-3.5 text-lg font-bold text-white shadow-lg shadow-indigo/30 transition hover:-translate-y-0.5">
              <Presentation size={20} /> Start stage mode
            </button>
            <button onClick={togglePresenter} className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 font-bold transition ${presenter ? "bg-theyyam text-white" : "bg-white ring-1 ring-line"}`}>
              {presenter ? <Mic size={18} /> : <MicOff size={18} />} Presenter notes: {presenter ? "ON" : "OFF"}
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-2"><Keyboard size={14} /> Stage mode: ← → move · T timer · N notes · F full screen · Esc exit</span>
          </div>
          <div className="mt-8"><RunSheet /></div>
        </div>
      </header>

      <WhatIsAgent />
      <Journey />
      <Channels />
      <TeamRelay />
      <Career />

      <section className="bg-ink py-14 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <p className="eyebrow text-gold">The whole life cycle in one breath</p>
          <p className="mt-4 font-display text-2xl font-bold leading-snug md:text-3xl">
            A message <span className="text-gold">knocks</span> → the agent <span className="text-gold">checks who’s asking</span> → <span className="text-gold">understands & plans</span> → opens the right <span className="text-gold">Skill</span> → <span className="text-gold">remembers, looks up, calls your systems</span>, maybe <span className="text-gold">asks a colleague</span> → <span className="text-gold">proof-reads</span> → <span className="text-gold">you approve</span> → it <span className="text-gold">acts</span> → it <span className="text-gold">writes the diary</span> and gets better.
          </p>
          <button onClick={() => setStage(true)} className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gold px-6 py-3 font-bold text-ink"><Presentation size={18} /> Present this</button>
        </div>
      </section>

      {stage && <StageMode onClose={() => setStage(false)} />}
    </PresenterCtx.Provider>
  );
}
