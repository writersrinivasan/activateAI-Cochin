import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type SkillMeta = {
  name: string;
  description: string;
  persona: string;
  sector: string;
  risk: "low" | "medium" | "high";
  mcpTools: string[];
  outputSections: string[];
};

export type SkillReference = { file: string; content: string; tokens: number };

export type Skill = SkillMeta & {
  body: string;
  raw: string;
  references: SkillReference[];
  tokens: { metadata: number; body: number; references: number };
};

const SKILLS_DIR = path.join(process.cwd(), "skills");

/** Rough token estimate (~4 chars per token): good enough to show the economics. */
export const estimateTokens = (s: string) => Math.ceil(s.length / 4);

let cache: Skill[] | null = null;

export function loadSkills(): Skill[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const dirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  cache = dirs.map((dir) => {
    const raw = fs.readFileSync(path.join(SKILLS_DIR, dir, "SKILL.md"), "utf8");
    const { data, content } = matter(raw);
    const md = (data.metadata ?? {}) as Record<string, string>;
    const refDir = path.join(SKILLS_DIR, dir, "references");
    const references: SkillReference[] = fs.existsSync(refDir)
      ? fs
          .readdirSync(refDir)
          .filter((f) => f.endsWith(".md"))
          .map((f) => {
            const c = fs.readFileSync(path.join(refDir, f), "utf8");
            return { file: `references/${f}`, content: c, tokens: estimateTokens(c) };
          })
      : [];
    const description = String(data.description ?? "");
    const name = String(data.name ?? dir);
    return {
      name,
      description,
      persona: md.persona ?? "",
      sector: md.sector ?? "",
      risk: (md.risk as SkillMeta["risk"]) ?? "low",
      mcpTools: (md["mcp-tools"] ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      outputSections: (md["output-sections"] ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      body: content.trim(),
      raw,
      references,
      tokens: {
        metadata: estimateTokens(name + description),
        body: estimateTokens(content),
        references: references.reduce((a, r) => a + r.tokens, 0),
      },
    };
  });
  return cache;
}

export const getSkill = (name: string) => loadSkills().find((s) => s.name === name);
