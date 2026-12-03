"use client";
import { createContext, useContext } from "react";
import {
  BellRing, ShieldCheck, Ear, ListChecks, BookOpen, NotebookPen, FileSearch, Plug, Users, SearchCheck, UserCheck, Send, LineChart,
  Crown, Wallet, Scale, MessagesSquare, Search, FilePen, KeyRound, FlaskConical, Eye, Rocket, Gauge, RefreshCw,
  FileWarning, Hand, Lock, Bug, IndianRupee, BadgeCheck, Mic, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  BellRing, ShieldCheck, Ear, ListChecks, BookOpen, NotebookPen, FileSearch, Plug, Users, SearchCheck, UserCheck, Send, LineChart,
  Crown, Wallet, Scale, MessagesSquare, Search, FilePen, KeyRound, FlaskConical, Eye, Rocket, Gauge, RefreshCw,
  FileWarning, Hand, Lock, Bug, IndianRupee, BadgeCheck,
};

export const PresenterCtx = createContext<{ on: boolean }>({ on: false });
export const usePresenter = () => useContext(PresenterCtx);

/** Speaker script: visible only when Presenter notes are switched on. */
export function SayThis({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { on } = usePresenter();
  if (!on) return null;
  return (
    <div className={`rise rounded-2xl border-2 border-dashed border-theyyam/50 bg-theyyam-50 p-4 text-[14px] leading-relaxed ${className}`}>
      <div className="mb-1 flex items-center gap-1.5 text-theyyam"><Mic size={15} /><span className="eyebrow">Say this</span></div>
      {children}
    </div>
  );
}

export function SectionHead({ id, eyebrow, color, title, accent, sub, mins }: { id: string; eyebrow: string; color: string; title: string; accent: string; sub?: string; mins?: number }) {
  return (
    <div id={id} className="scroll-mt-20">
      <div className="flex flex-wrap items-center gap-2">
        <p className="eyebrow" style={{ color }}>{eyebrow}</p>
        {mins ? <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[10.5px] font-bold text-white">⏱ {mins} min</span> : null}
      </div>
      <h2 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
        {title} <span style={{ color }}>{accent}</span>
      </h2>
      {sub && <p className="mt-3 max-w-3xl text-lg text-ink-2">{sub}</p>}
    </div>
  );
}
