import type { Skill } from "./skills";

export type Chunk = { skill: string; file: string; heading: string; text: string; score: number };

const STOP = new Set(
  "the a an and or of to in for on at by is are be with as it this that from we our you your can should do does how what when which who will next".split(" "),
);
const tokenize = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9ഀ-ൿ ]+/g, " ").split(/\s+/).filter((t) => t.length > 2 && !STOP.has(t));

/** Split reference markdown into heading-level chunks (one chunk = one "## section"). */
export function chunkSkillReferences(skill: Skill) {
  const out: Omit<Chunk, "score">[] = [];
  for (const ref of skill.references) {
    let heading = ref.file;
    let buf: string[] = [];
    const flush = () => {
      const text = buf.join("\n").trim();
      if (text) out.push({ skill: skill.name, file: ref.file, heading, text });
      buf = [];
    };
    for (const line of ref.content.split("\n")) {
      if (line.startsWith("## ")) {
        flush();
        heading = line.slice(3).trim();
      } else if (!line.startsWith("# ")) buf.push(line);
    }
    flush();
  }
  return out;
}

/**
 * BM25 retrieval over the selected Skills' reference chunks. In production this is a vector
 * store (Chroma, pgvector, Azure AI Search); the pipeline (chunk → score → top-k → ground) is identical.
 */
export function retrieve(query: string, skills: Skill[], k = 4): Chunk[] {
  const chunks = skills.flatMap(chunkSkillReferences);
  if (!chunks.length) return [];
  const docs = chunks.map((c) => tokenize(c.heading + " " + c.text));
  const avg = docs.reduce((a, d) => a + d.length, 0) / docs.length;
  const df = new Map<string, number>();
  docs.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const q = tokenize(query);
  const k1 = 1.4, b = 0.75, N = docs.length;
  return chunks
    .map((c, i) => {
      const d = docs[i];
      let score = 0;
      for (const t of q) {
        const tf = d.filter((x) => x === t).length;
        if (!tf) continue;
        const idf = Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
        score += idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * d.length) / avg)));
      }
      return { ...c, score: Math.round(score * 100) / 100 };
    })
    .sort((a, b2) => b2.score - a.score)
    .slice(0, k);
}

/** Level-1 routing without an LLM: keyword overlap between the query and each Skill's description. */
export function keywordRoute(query: string, skills: Skill[]) {
  const q = new Set(tokenize(query));
  return skills
    .map((s) => {
      const d = tokenize(s.description + " " + s.name.replace(/-/g, " "));
      const hits = d.filter((t) => q.has(t) || [...q].some((x) => x.length > 4 && t.startsWith(x.slice(0, 5))));
      return { name: s.name, score: new Set(hits).size };
    })
    .sort((a, b) => b.score - a.score);
}
