import { Annotation, StateGraph, START, END, MemorySaver, interrupt } from "@langchain/langgraph";
import { ChatGroq } from "@langchain/groq";
import { loadSkills, getSkill, estimateTokens, type Skill } from "../skills";
import { retrieve, keywordRoute, type Chunk } from "../rag";
import { callMcpTool, type McpCall } from "../mcp";

/* ------------------------------------------------------------------ */
/*  Trace events: what the UI animates                                 */
/* ------------------------------------------------------------------ */
export type TraceEvent = {
  node: string;
  title: string;
  detail?: string;
  level?: "L1" | "L2" | "L3" | "RAG" | "MCP" | "LLM" | "CHECK" | "HITL" | "DONE";
  data?: unknown;
  tokens?: number;
};

/* ------------------------------------------------------------------ */
/*  Shared state: the "vanchipattu" rhythm every node follows          */
/* ------------------------------------------------------------------ */
const State = Annotation.Root({
  query: Annotation<string>(),
  persona: Annotation<string>(),
  selected: Annotation<string[]>({ reducer: (_a, b) => b, default: () => [] }),
  routingReason: Annotation<string>({ reducer: (_a, b) => b, default: () => "" }),
  chunks: Annotation<Chunk[]>({ reducer: (_a, b) => b, default: () => [] }),
  toolCalls: Annotation<McpCall[]>({ reducer: (_a, b) => b, default: () => [] }),
  draft: Annotation<string>({ reducer: (_a, b) => b, default: () => "" }),
  feedback: Annotation<string>({ reducer: (_a, b) => b, default: () => "" }),
  attempts: Annotation<number>({ reducer: (_a, b) => b, default: () => 0 }),
  valid: Annotation<boolean>({ reducer: (_a, b) => b, default: () => false }),
  review: Annotation<"approve" | "revise" | "">({ reducer: (_a, b) => b, default: () => "" }),
  final: Annotation<string>({ reducer: (_a, b) => b, default: () => "" }),
  mode: Annotation<"groq" | "offline">({ reducer: (_a, b) => b, default: () => "offline" }),
  trace: Annotation<TraceEvent[]>({ reducer: (a, b) => a.concat(b), default: () => [] }),
});
type S = typeof State.State;

/* Keep the checkpointer alive across hot reloads so HITL resume works. */
const g = globalThis as unknown as { __vallamSaver?: MemorySaver };
export const checkpointer = (g.__vallamSaver ??= new MemorySaver());

export type LlmConfig = { apiKey?: string; model?: string };

const SECTIONS = ["Recommendation", "Numbers & data", "Actions (next 7 days)", "Risks & checks"];

export function buildGraph(cfg: LlmConfig) {
  const llm = cfg.apiKey
    ? new ChatGroq({
        apiKey: cfg.apiKey,
        model: cfg.model || "llama-3.3-70b-versatile",
        temperature: 0.3,
        // Reasoning models think before answering: give them room, and keep the thinking short.
        maxTokens: /gpt-oss|qwen3|deepseek-r1/i.test(cfg.model ?? "") ? 4096 : 1400,
        ...(/gpt-oss/i.test(cfg.model ?? "") ? { reasoningEffort: "low" as const } : {}),
      })
    : null;

  const ask = async (system: string, user: string) => {
    if (!llm) return null;
    const res = await llm.invoke([
      { role: "system", content: system },
      { role: "user", content: user },
    ]);
    return typeof res.content === "string" ? res.content : JSON.stringify(res.content);
  };

  /* 1 · Level-1 discovery: only name + description of every Skill is visible */
  const discover = async (s: S): Promise<Partial<S>> => {
    const all = loadSkills();
    const catalog = all.map((k) => `- ${k.name}: ${k.description}`).join("\n");
    const catalogTokens = estimateTokens(catalog);
    const fullTokens = all.reduce((a, k) => a + k.tokens.metadata + k.tokens.body + k.tokens.references, 0);
    let selected: string[] = [];
    let reason = "";
    let mode: S["mode"] = llm ? "groq" : "offline";
    if (llm) {
      try {
        const out = await ask(
          "You are a router. From the Skill catalog, choose the 1 or 2 Skills (most relevant first) whose description matches the user's request. Reply ONLY with JSON: {\"skills\":[\"name\"],\"reason\":\"one sentence\"}. Use an empty list if none fit.",
          `Catalog:\n${catalog}\n\nUser (${s.persona || "business leader"}): ${s.query}`,
        );
        const json = JSON.parse((out ?? "{}").match(/\{[\s\S]*\}/)?.[0] ?? "{}");
        selected = (json.skills ?? []).filter((n: string) => getSkill(n)).slice(0, 2);
        reason = json.reason ?? "";
      } catch (e) {
        mode = "offline";
        reason = `Groq call failed (${(e as Error).message.slice(0, 80)}): fell back to keyword routing.`;
      }
    }
    if (!selected.length) {
      const ranked = keywordRoute(s.query, all).filter((r) => r.score > 0);
      selected = ranked.slice(0, ranked[1] && ranked[1].score >= ranked[0].score * 0.6 ? 2 : 1).map((r) => r.name);
      reason ||= "Matched on description keywords (offline router).";
    }
    return {
      selected,
      routingReason: reason,
      mode,
      trace: [
        {
          node: "discover",
          level: "L1",
          title: `Scanned ${all.length} Skill descriptions → picked ${selected.length}`,
          detail: reason,
          tokens: catalogTokens,
          data: { picked: selected, catalogTokens, wouldCostIfAllLoaded: fullTokens },
        },
      ],
    };
  };

  /* 2 · Level-2: load the chosen SKILL.md bodies */
  const loadSkill = async (s: S): Promise<Partial<S>> => {
    const skills = s.selected.map((n) => getSkill(n)!).filter(Boolean);
    return {
      trace: skills.map((k) => ({
        node: "load_skill",
        level: "L2" as const,
        title: `Loaded ${k.name}/SKILL.md`,
        detail: `${k.persona} · risk: ${k.risk} · tools: ${k.mcpTools.join(", ") || "none"}`,
        tokens: k.tokens.body,
        data: { body: k.body },
      })),
    };
  };

  /* 3 · Level-3 + RAG: retrieve only the reference sections that matter */
  const rag = async (s: S): Promise<Partial<S>> => {
    const skills = s.selected.map((n) => getSkill(n)!).filter(Boolean);
    const chunks = retrieve(s.query + " " + skills.map((k) => k.description).join(" "), skills, 4);
    return {
      chunks,
      trace: [
        {
          node: "retrieve",
          level: "RAG",
          title: `Retrieved ${chunks.length} reference chunks (BM25)`,
          detail: chunks.map((c) => `${c.file} › ${c.heading} (${c.score})`).join(" | "),
          tokens: chunks.reduce((a, c) => a + estimateTokens(c.text), 0),
          data: chunks,
        },
      ],
    };
  };

  /* 4 · MCP: call the tools the Skill declared */
  const tools = async (s: S): Promise<Partial<S>> => {
    const names = [...new Set(s.selected.flatMap((n) => getSkill(n)?.mcpTools ?? []))];
    const calls = await Promise.all(names.map((t) => callMcpTool(t, s.query)));
    return {
      toolCalls: calls,
      trace: calls.map((c) => ({
        node: "mcp_tools",
        level: "MCP" as const,
        title: `${c.server} → ${c.tool}()`,
        detail: `${c.ms} ms · simulated MCP server`,
        data: { request: c.request, result: c.result },
      })),
    };
  };

  /* 5 · Compose: the general agent executes the Skill */
  const compose = async (s: S): Promise<Partial<S>> => {
    const skills = s.selected.map((n) => getSkill(n)!).filter(Boolean);
    const attempts = s.attempts + 1;
    let draft: string | null = null;
    let mode = s.mode;
    let note = s.feedback;
    if (llm && mode === "groq") {
      try {
        draft = await ask(
          [
            "You are Vallam, ONE general-purpose business agent for Kerala enterprises. You have no domain knowledge of your own beyond what the loaded Skills give you.",
            "Follow each loaded Skill's workflow, rules & gotchas and output format EXACTLY.",
            `Use exactly these markdown H2 headings in order: ${SECTIONS.map((x) => `"## ${x}"`).join(", ")}.`,
            "Use only facts from the MCP tool results and retrieved references; say 'sample data' where relevant. Use markdown tables for numbers. Be crisp: at most 380 words. Write for a business decision-maker, not an engineer.",
            "\n=== LOADED SKILLS ===\n" + skills.map((k) => `### ${k.name}\n${k.body}`).join("\n\n"),
          ].join("\n"),
          [
            `Request from ${s.persona || "a business leader"}: ${s.query}`,
            "\n=== MCP TOOL RESULTS ===\n" + JSON.stringify(s.toolCalls.map((c) => ({ tool: `${c.server}.${c.tool}`, result: c.result }))),
            "\n=== RETRIEVED REFERENCES (RAG) ===\n" + s.chunks.map((c) => `[${c.file} › ${c.heading}]\n${c.text}`).join("\n\n"),
            s.feedback ? `\n=== FEEDBACK TO FIX ===\n${s.feedback}` : "",
          ].join("\n"),
        );
      } catch (e) {
        mode = "offline";
        draft = null;
        note = `Groq error (${(e as Error).message.slice(0, 90)}): switched to offline composer`;
      }
    }
    if (draft !== null && !draft.trim()) {
      draft = null;
      note = "Model returned an empty answer (likely spent its budget reasoning): switched to offline composer";
    }
    draft ??= offlineCompose({ ...s, feedback: s.feedback }, skills);
    return {
      draft,
      attempts,
      mode,
      trace: [
        {
          node: "compose",
          level: "LLM",
          title: mode === "groq" ? `Groq (${cfg.model || "llama-3.3-70b-versatile"}) drafted the answer · attempt ${attempts}` : `Offline composer drafted the answer · attempt ${attempts}`,
          detail: note ? `Applied: ${note}` : "Followed Skill workflow + output format",
          tokens: estimateTokens(draft),
        },
      ],
    };
  };

  /* 6 · Validate: deterministic script, like scripts/validate.py in a Skill */
  const validate = async (s: S): Promise<Partial<S>> => {
    const missing = SECTIONS.filter((h) => !new RegExp(`^#{2,3}\\s*${h.replace(/[()&]/g, (m) => "\\" + m)}`, "im").test(s.draft));
    const valid = missing.length === 0;
    return {
      valid,
      feedback: valid ? "" : `Missing required sections: ${missing.join(", ")}. Use the exact headings.`,
      trace: [
        {
          node: "validate",
          level: "CHECK",
          title: valid ? "Validation passed: all 4 required sections present" : `Validation failed: missing ${missing.join(", ")}`,
          detail: valid ? "Output format matches SKILL.md" : "Looping back to compose (validate → fix → repeat)",
        },
      ],
    };
  };

  /* 7 · Human-in-the-loop: maker-checker for high-risk Skills */
  const humanReview = async (s: S): Promise<Partial<S>> => {
    const decision = interrupt({
      draft: s.draft,
      approver: s.selected.map((n) => getSkill(n)?.persona).join(" / "),
      reason: "High-risk Skill: a human must approve before anything is sent or booked.",
    }) as { action: "approve" | "revise"; note?: string };
    return {
      review: decision.action,
      feedback: decision.action === "revise" ? `Human reviewer asked: ${decision.note}` : "",
      trace: [
        {
          node: "human_review",
          level: "HITL",
          title: decision.action === "approve" ? "Approved by human checker ✔" : "Human asked for a revision ↺",
          detail: decision.note || undefined,
        },
      ],
    };
  };

  const finalize = async (s: S): Promise<Partial<S>> => ({
    final: s.draft,
    trace: [{ node: "finalize", level: "DONE", title: "Answer delivered", detail: `${s.selected.length} Skill(s) · ${s.toolCalls.length} MCP calls · ${s.chunks.length} RAG chunks` }],
  });

  const noSkill = async (): Promise<Partial<S>> => ({
    final:
      "## Recommendation\nNo Skill in the library matches this request yet, so the agent would only give generic advice.\n\n## Numbers & data\nNot applicable.\n\n## Actions (next 7 days)\n- Write a new SKILL.md for this workflow (see the 8-step procedure).\n\n## Risks & checks\n- A general agent without a Skill reasons from first principles every time, which gives inconsistent results.",
    trace: [{ node: "finalize", level: "DONE", title: "No matching Skill: this is the gap a new Skill fills" }],
  });

  const isHighRisk = (s: S) => s.selected.some((n) => getSkill(n)?.risk === "high");

  return new StateGraph(State)
    .addNode("discover", discover)
    .addNode("load_skill", loadSkill)
    .addNode("retrieve", rag)
    .addNode("mcp_tools", tools)
    .addNode("compose", compose)
    .addNode("validate", validate)
    .addNode("human_review", humanReview)
    .addNode("finalize", finalize)
    .addNode("no_skill", noSkill)
    .addEdge(START, "discover")
    .addConditionalEdges("discover", (s) => (s.selected.length ? "load_skill" : "no_skill"), ["load_skill", "no_skill"])
    .addEdge("no_skill", END)
    .addEdge("load_skill", "retrieve")
    .addEdge("load_skill", "mcp_tools")
    .addEdge(["retrieve", "mcp_tools"], "compose")
    .addEdge("compose", "validate")
    .addConditionalEdges(
      "validate",
      (s) => (!s.valid && s.attempts < 2 ? "compose" : isHighRisk(s) ? "human_review" : "finalize"),
      ["compose", "human_review", "finalize"],
    )
    .addConditionalEdges("human_review", (s) => (s.review === "revise" && s.attempts < 4 ? "compose" : "finalize"), ["compose", "finalize"])
    .addEdge("finalize", END)
    .compile({ checkpointer });
}

/* ------------------------------------------------------------------ */
/*  Offline composer: keeps the stage demo alive with no API key        */
/* ------------------------------------------------------------------ */
function offlineCompose(s: S, skills: Skill[]): string {
  const k = skills[0];
  const rules = skills.flatMap((x) => (x.body.split("## Rules & gotchas")[1] ?? "").split("##")[0].split("\n").filter((l) => l.startsWith("- "))).slice(0, 4);
  const steps = skills.flatMap((x) => (x.body.split("## Workflow")[1] ?? "").split("##")[0].split("\n").filter((l) => l.startsWith("- [ ]")).map((l) => l.replace("- [ ] ", ""))).slice(0, 5);
  const dataRows = s.toolCalls
    .map((c) => {
      const flat = Object.entries(c.result as Record<string, unknown>)
        .filter(([, v]) => typeof v !== "object")
        .slice(0, 3)
        .map(([kk, v]) => `${kk}: ${v}`)
        .join("; ");
      return `| ${c.server}.${c.tool} | ${flat || "structured data (see trace)"} |`;
    })
    .join("\n");
  return [
    "## Recommendation",
    `**Offline demo mode.** Vallam loaded **${skills.map((x) => x.name).join(" + ")}** for ${k.persona}. Add your Groq key (BYOK) and the same graph produces a reasoned recommendation. The Skill, data and checks below do not change.`,
    "",
    "## Numbers & data",
    "| Source (MCP, sample) | Key values |",
    "|---|---|",
    dataRows || "| none | - |",
    "",
    s.chunks.length ? `Grounded on: ${s.chunks.map((c) => `*${c.heading}*`).join(", ")}` : "",
    "",
    "## Actions (next 7 days)",
    ...steps,
    "",
    "## Risks & checks",
    ...rules,
    s.feedback ? `\n> Reviewer note applied: ${s.feedback}` : "",
  ].join("\n");
}
