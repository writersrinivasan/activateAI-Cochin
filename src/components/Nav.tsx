"use client";
import Image from "next/image";
import Link from "next/link";
import { KeyRound, Route } from "lucide-react";
import { useSettings } from "./Settings";

const LINKS = [
  ["/#speaker", "Speaker"],
  ["/#shift", "The Shift"],
  ["/#kerala", "Kerala Lens"],
  ["/#concepts", "RAG · MCP"],
  ["/#skills", "Skills Library"],
  ["/#studio", "Live Agent"],
  ["/#playbook", "Playbook"],
  ["/#glossary", "Glossary"],
];

export function Nav() {
  const { apiKey, setOpen } = useSettings();
  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-2.5">
        <Link href="/" className="flex items-center gap-2">
          <VallamMark />
          <span className="font-display text-lg font-extrabold tracking-tight">Vallam<span className="text-teal">.AI</span></span>
        </Link>
        <span className="hidden h-6 w-px bg-line md:block" />
        <Image src="/brand/oneyoto.png" alt="One Yoto" width={64} height={24} className="hidden h-6 w-auto md:block" />
        <ul className="ml-auto hidden items-center gap-0.5 xl:flex">
          {LINKS.map(([h, l]) => (
            <li key={h}><a href={h} className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] font-semibold text-ink-2 hover:bg-gold-50 hover:text-ink">{l}</a></li>
          ))}
        </ul>
        <Link href="/lifecycle" className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-teal to-indigo px-3.5 py-1.5 text-sm font-bold text-white shadow-sm xl:ml-2">
          <Route size={15} /> Agent Lifecycle
        </Link>
        <button onClick={() => setOpen(true)} className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold ${apiKey ? "bg-leaf-50 text-leaf" : "bg-ink text-white"}`}>
          <KeyRound size={15} /> {apiKey ? "Groq key set" : "Add Groq key"}
        </button>
      </div>
    </nav>
  );
}

export function VallamMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <defs>
        <linearGradient id="vm" x1="0" x2="1"><stop offset="0" stopColor="#0e9f8e" /><stop offset="1" stopColor="#3b3fd8" /></linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#vm)" />
      <path d="M5 24 Q20 31 35 15 L33 22 Q20 32 7 27 Z" fill="#fbf8f1" />
      {[11, 16, 21, 26].map((x) => <line key={x} x1={x} y1={25} x2={x - 3} y2={33} stroke="#d4a017" strokeWidth="2" strokeLinecap="round" />)}
    </svg>
  );
}
