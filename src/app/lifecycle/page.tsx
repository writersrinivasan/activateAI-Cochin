import type { Metadata } from "next";
import { SettingsProvider } from "@/components/Settings";
import { Nav } from "@/components/Nav";
import { Assistant } from "@/components/Assistant";
import { LifecycleApp } from "@/components/lifecycle/LifecycleApp";

export const metadata: Metadata = {
  title: "Life of an AI Agent · Vallam.AI | Activate AI Cochin 2026",
  description: "Where an AI agent starts, where it travels, how it communicates, and its life cycle in your company, explained in plain words for a mixed audience.",
};

export default function LifecyclePage() {
  return (
    <SettingsProvider>
      <Nav />
      <main>
        <LifecycleApp />
      </main>
      <footer className="bg-ink px-5 py-8 text-center text-sm text-white/70">
        Srinivasan Ramanujam · One Yoto: An Agentic AI Product Development Company · srinivasan@oneyoto.in · Sample business data for training.
      </footer>
      <Assistant />
    </SettingsProvider>
  );
}
