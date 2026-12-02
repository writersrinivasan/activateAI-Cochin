# Vallam.AI: Build Skills, Not Agents

HP Connect · Activate AI · **Cochin, 16 Dec 2026** · Srinivasan Ramanujam (One Yoto)

A Next.js app that shows Kerala leaders how agentic AI works: **one general agent** (LangGraph) plus a **library of SKILL.md Skills**, with RAG, MCP and human-in-the-loop, and an AI Assistant on **Groq (BYOK)**.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
# or for the stage: npm run build && npm start
```

No `.env` is needed. Click **Add Groq key** in the navbar and paste a key from console.groq.com. It is stored only in the browser (localStorage) and sent per request. Without a key, the live agent runs in **offline demo mode**: the same LangGraph graph, Skills, RAG and MCP, with a template composer in place of the LLM.

## Page flow (presenter order)

1. **Speaker**: profile, metrics and the Chennai → Jaipur → Cochin tour
2. **Today's product**: Vallam.AI ("one boat, many oars")
3. **The Shift**: bespoke agents vs one agent + Skills; the stack; the snake-boat metaphor
4. **Kerala Lens**: why 7 businesses instead of 1 vertical; who's in the room (CXO/CFO/CTO/MSME)
5. **RAG · MCP · Orchestration**: animated, Kerala analogies, with an "under the hood" toggle for CTOs
6. **Skills Library**: real files in `skills/`, the anatomy, and the progressive-disclosure token chart
7. **Live Agent Studio**: pick a scenario → watch the graph → approve at the HITL gate
8. **Playbook**: 8 steps, Skill-vs-agent decision, pre-ship checklist, 30-day plan
9. **Glossary**: 48 terms, 18 flagged critical
10. **Ask Vallam Guide**: floating Groq chat (bottom right)

Stage tip: run the **wedding speech** scenario last. No Skill matches it, which shows the gap a new Skill fills.

## Architecture

```
skills/<name>/SKILL.md + references/*.md   ← the expertise (edit these, not code)
src/lib/skills.ts      parse frontmatter, token estimates (progressive disclosure)
src/lib/rag.ts         heading-level chunking + BM25 retrieval; keyword router fallback
src/lib/mcp.ts         8 simulated MCP servers (JSON-RPC tools/call envelopes, SAMPLE data)
src/lib/agent/graph.ts LangGraph StateGraph:
  discover(L1) → load_skill(L2) → [retrieve(RAG) ∥ mcp_tools] → compose → validate
      validate ─fail→ compose (retry)   validate ─high-risk→ human_review (interrupt) → finalize
src/app/api/agent      streams node updates as NDJSON; resumes HITL via Command({resume})
src/app/api/chat       Groq streaming chat (BYOK header x-groq-key)
src/app/api/models     validates the key and lists its models
```

**Add a Skill:** create `skills/<verb-ing-noun>/SKILL.md` with `name`, `description` and `metadata` (`persona`, `sector`, `risk`, `mcp-tools`, `output-sections`). Restart, and it appears in the library and becomes routable. No code changes are needed, and that is the point.

## Caveats

- All MCP data is **sample data**. Regulatory notes in `references/` are training summaries; verify them before any business use.
- The HITL checkpointer is in-memory (`MemorySaver`), so it works for a single local server. Use a persistent checkpointer for multi-instance deployments.
