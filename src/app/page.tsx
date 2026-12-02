import Image from "next/image";
import { SettingsProvider } from "@/components/Settings";
import { Nav, VallamMark } from "@/components/Nav";
import { SpeakerHero } from "@/components/SpeakerHero";
import { ShiftSection } from "@/components/ShiftSection";
import { KeralaLens } from "@/components/KeralaLens";
import { ConceptVisuals } from "@/components/ConceptVisuals";
import { SkillsLibrary } from "@/components/SkillsLibrary";
import { AgentStudio } from "@/components/AgentStudio";
import { Playbook } from "@/components/Playbook";
import { Glossary } from "@/components/Glossary";
import { Assistant } from "@/components/Assistant";

export default function Home() {
  return (
    <SettingsProvider>
      <Nav />
      <main>
        <SpeakerHero />
        <ProductIntro />
        <ShiftSection />
        <KeralaLens />
        <ConceptVisuals />
        <SkillsLibrary />
        <AgentStudio />
        <Playbook />
        <Glossary />
      </main>
      <Footer />
      <Assistant />
    </SettingsProvider>
  );
}

function ProductIntro() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white">
      <div aria-hidden className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(600px 300px at 15% 20%, #0e9f8e, transparent), radial-gradient(500px 300px at 85% 80%, #d6287f, transparent), radial-gradient(400px 260px at 60% 10%, #3b3fd8, transparent)" }} />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="flex items-center gap-3"><VallamMark size={44} /><span className="eyebrow text-gold">Today’s product</span></div>
        <h2 className="mt-4 max-w-5xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          Vallam.AI: <span className="text-gold">one boat, many oars.</span>
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-white/80">
          A working agentic AI studio for Kerala businesses. It has one general agent orchestrated by <b className="text-white">LangGraph</b>, a library of <b className="text-white">SKILL.md</b> Skills, <b className="text-white">RAG</b> over each Skill’s references, <b className="text-white">MCP</b> connectors to business systems, and a <b className="text-white">human approval gate</b>. The AI Assistant runs on <b className="text-white">Groq</b> with your own key.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
          {[["1", "general agent"], ["7", "Kerala Skills"], ["8", "MCP connectors"], ["9", "LangGraph nodes"], ["48", "glossary terms"]].map(([v, l]) => (
            <div key={l} className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
              <div className="font-display text-4xl font-extrabold text-gold">{v}</div>
              <div className="text-sm text-white/75">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#studio" className="rounded-xl bg-gold px-5 py-3 font-bold text-ink">Run the live agent →</a>
          <a href="#shift" className="rounded-xl border border-white/30 px-5 py-3 font-bold">Start with the why</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="kasavu-border" />
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/brand/oneyoto.png" alt="One Yoto" width={90} height={34} className="h-8 w-auto rounded bg-white px-2 py-1" />
            <span className="font-display text-lg font-bold">One Yoto: An Agentic AI Product Development Company</span>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            Built for HP Connect · Activate AI, Cochin, 16 Dec 2026, by Srinivasan Ramanujam · srinivasan@oneyoto.in · www.oneyoto.in.
            Concepts drawn from Anthropic’s “Don’t Build Agents, Build Skills Instead” talk, the Agent Skills docs and the agentskills.io open spec. Business data in demos is sample data for training.
          </p>
        </div>
        <p className="font-display text-2xl font-extrabold text-gold">Build Skills. Not agents.</p>
      </div>
    </footer>
  );
}
