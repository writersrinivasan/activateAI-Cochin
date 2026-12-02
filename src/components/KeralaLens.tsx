import { Fish, Leaf, Flower2, HeartPulse, Cpu, Plane, CloudRain, Ship, Crown, Wallet, Code2, Store, Lightbulb } from "lucide-react";

const SECTORS = [
  { icon: Fish, t: "Marine & seafood exports", d: "Kochi–Aroor processing belt. MPEDA is headquartered in Kochi.", skill: "preparing-seafood-export-shipments", c: "text-indigo bg-indigo-50" },
  { icon: Leaf, t: "Spices & plantations", d: "Idukki cardamom, pepper and tea. The Spices Board is headquartered in Kochi.", skill: "advising-cardamom-auction-sales", c: "text-leaf bg-leaf-50" },
  { icon: Flower2, t: "Ayurveda & wellness tourism", d: "Backwaters, Karkidakam rejuvenation season, international guests.", skill: "designing-karkidakam-wellness-packages", c: "text-magenta bg-magenta-50" },
  { icon: HeartPulse, t: "Healthcare & medical value travel", d: "Kochi hospitals serve patients from the Gulf, Africa and the Maldives.", skill: "coordinating-medical-value-travel", c: "text-theyyam bg-theyyam-50" },
  { icon: Cpu, t: "IT services & startups", d: "Infopark Kochi, Technopark, the Kerala Startup Mission ecosystem.", skill: "responding-to-it-services-rfps", c: "text-teal bg-teal-50" },
  { icon: Wallet, t: "MSMEs & family businesses", d: "Cash flow, GST and receivables: the universal CFO headache.", skill: "managing-msme-cashflow-and-gst", c: "text-gold bg-gold-50" },
  { icon: CloudRain, t: "Monsoon & climate resilience", d: "2018 floods taught every board the value of a continuity plan.", skill: "planning-monsoon-business-continuity", c: "text-indigo bg-indigo-50" },
  { icon: Ship, t: "Ports & logistics", d: "ICTT Vallarpadam, Cochin Shipyard, Vizhinjam deep-water port.", skill: "via MCP connectors", c: "text-teal bg-teal-50" },
  { icon: Plane, t: "The Gulf NRI economy", d: "Diaspora customers, investors and families: a cross-cutting audience.", skill: "a segment in many Skills", c: "text-magenta bg-magenta-50" },
];

const ROOM = [
  { icon: Crown, who: "CXO / MD", care: "Speed of adoption, risk, competitive edge", first: "A board-brief or BCP Skill", ask: "“Which 5 decisions do we explain to new people again and again?”", c: "from-indigo to-[#6366f1]" },
  { icon: Wallet, who: "CFO", care: "Cash, compliance, audit trail, maker-checker", first: "Receivables & GST Skill", ask: "“Where does a human approve before money moves?”", c: "from-gold to-[#f0b429]" },
  { icon: Code2, who: "CTO", care: "One secure runtime, connectors, governance", first: "RFP response / code-review Skill", ask: "“Do we need a new agent, or a new SKILL.md?”", c: "from-teal to-leaf" },
  { icon: Store, who: "MSME owner", care: "Low cost, no big IT team, quick wins", first: "Collections reminder Skill", ask: "“What do I always tell my staff to check?” Write that down.", c: "from-theyyam to-magenta" },
];

export function KeralaLens() {
  return (
    <section id="kerala" className="section">
      <div className="mx-auto max-w-7xl px-5">
        <p className="eyebrow text-leaf">02 · The Kerala lens</p>
        <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Not one industry. <span className="text-leaf">One agent, seven Kerala businesses.</span>
        </h2>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="card flex flex-col bg-ink p-6 text-white">
            <div className="flex items-center gap-2 text-gold"><Lightbulb size={18} /><span className="eyebrow">Design decision for Cochin</span></div>
            <p className="mt-3 leading-relaxed text-white/85">
              Jaipur was one strong vertical (textile exports). Kerala’s economy is <b className="text-white">diversified and service-led</b>: seafood, spices, wellness, healthcare, IT, and a Gulf-connected customer base. The Kochi room mixes traditional business owners with <b className="text-white">tech-literate leaders from Infopark and the startup ecosystem</b>.
            </p>
            <p className="mt-3 leading-relaxed text-white/85">
              So today we use that diversity as the proof. <b className="text-gold">The same agent</b> serves seven different businesses, and only the Skill changes. We stay functional first, with an “under the hood” layer always one click away for the technical people in the room.
            </p>
            <div className="mt-auto pt-6">
              <p className="eyebrow text-white/50">How today’s session flows</p>
              <ol className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
                {[["Why", "The shift to Skills", "bg-theyyam"], ["See", "RAG · MCP · rhythm", "bg-magenta"], ["Run", "Live Kerala agent", "bg-indigo"], ["Act", "30-day playbook", "bg-leaf"]].map(([a, b, c], i) => (
                  <li key={a} className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                    <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-extrabold text-white ${c}`}>{i + 1}</span>
                    <b className="mt-2 block font-display text-white">{a}</b>
                    <span className="text-[12px] text-white/65">{b}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {SECTORS.map(({ icon: Icon, t, d, skill, c }) => (
              <div key={t} className="card p-4">
                <span className={`grid h-9 w-9 place-items-center rounded-xl ${c}`}><Icon size={18} /></span>
                <h3 className="mt-2 font-display text-[15px] font-bold leading-snug">{t}</h3>
                <p className="mt-1 text-[12.5px] leading-snug text-ink-2">{d}</p>
                <p className="mt-2 truncate font-mono text-[10.5px] text-teal" title={skill}>↳ {skill}</p>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mt-12 font-display text-2xl font-extrabold">Who’s in the room, and what Skills mean for them</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ROOM.map(({ icon: Icon, who, care, first, ask, c }) => (
            <div key={who} className="card overflow-hidden">
              <div className={`flex items-center gap-2 bg-gradient-to-r ${c} px-5 py-4 text-white`}><Icon size={20} /><span className="font-display text-lg font-bold">{who}</span></div>
              <dl className="space-y-3 p-5 text-sm">
                <div><dt className="eyebrow text-ink-2">Cares about</dt><dd className="mt-0.5 font-medium">{care}</dd></div>
                <div><dt className="eyebrow text-ink-2">First Skill to write</dt><dd className="mt-0.5 font-medium">{first}</dd></div>
                <div><dt className="eyebrow text-ink-2">Question for Monday</dt><dd className="mt-0.5 italic text-ink-2">{ask}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
