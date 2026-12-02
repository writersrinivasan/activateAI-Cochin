---
name: responding-to-it-services-rfps
description: Drafts a bid/no-bid decision and a response outline for an IT services RFP received by a Kochi (Infopark / Technopark / KSUM) software company. It matches requirements to bench capacity and past case studies, proposes a delivery model and team, and estimates effort. Use when the user mentions an RFP, RFQ, tender, proposal, a bid for a client project, "should we bid", staffing a new deal or a delivery plan for an overseas client.
metadata:
  persona: CTO / Delivery head / Founder
  sector: IT services & startups
  risk: medium
  mcp-tools: talent-bench.get_bench_capacity, fx-rates.get_rate
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Responding to IT services RFPs

## When this applies
Fixed-price or time-and-material software RFPs from domestic or overseas clients. OUT of scope: government e-tenders with statutory formats.

## Workflow
- [ ] 1. Extract from the RFP: scope, tech stack, timeline, client geography, evaluation criteria and the commercial model.
- [ ] 2. Call `talent-bench.get_bench_capacity` for the required skills.
- [ ] 3. Score bid/no-bid on the 5 criteria in references/bid-scorecard.md. Bid only if the score is ≥ 18/25.
- [ ] 4. Propose a team pyramid and an onsite/offshore split. Note the time-zone overlap needed.
- [ ] 5. Call `fx-rates.get_rate` and quote in the client currency, with an INR cost floor.
- [ ] 6. Outline the response: understanding, solution, team, plan, case studies, commercials, assumptions.

## Rules & gotchas
- Never bid on a fixed price when the requirements are under-specified: propose a paid discovery phase first.
- Kerala's advantage is retention and stable teams. Quote the attrition rate if it is good, and lead with continuity.
- Always list assumptions explicitly. Unlisted assumptions become free scope.
- Check that the reuse of AI-generated code is permitted by the client's policy before proposing it.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks. Include the bid scorecard.

## More detail
- Bid scorecard → references/bid-scorecard.md
