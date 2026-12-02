import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({ variable: "--nf-display", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Inter({ variable: "--nf-body", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--nf-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vallam.AI · Build Skills, Not Agents | Activate AI Cochin 2026",
  description:
    "HP Connect · Activate AI, Cochin, 16 Dec 2026. A functional walkthrough of Agentic AI for Kerala leaders: one general agent, a library of SKILL.md Skills, RAG, MCP and LangGraph orchestration. By Srinivasan Ramanujam, One Yoto.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
