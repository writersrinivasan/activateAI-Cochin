---
name: advising-cardamom-auction-sales
description: Advises Idukki cardamom growers and spice traders on whether to sell at the coming Spices Board e-auction or hold stock. It reads recent auction prices, arrivals and the weather outlook, and states the decision with its rationale and a stop-loss rule. Use when the user mentions cardamom, the spice auction, Puttady or Bodinayakanur, the price trend, "sell or hold", or plantation stock.
metadata:
  persona: Planter / Spice trader
  sector: Spices & plantations
  risk: medium
  mcp-tools: spice-auction.get_recent_auctions, kerala-weather.get_monsoon_outlook
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Advising cardamom auction sales

## When this applies
Small cardamom lots sold through the e-auction. OUT of scope: futures trading and pepper (separate Skill).

## Workflow
- [ ] 1. Call `spice-auction.get_recent_auctions` for cardamom (last 6 auctions).
- [ ] 2. Compute the trend: average price this week vs the 6-auction average, and arrivals vs the average.
- [ ] 3. Call `kerala-weather.get_monsoon_outlook` for Idukki. Rain deficits during flowering reduce next season's supply, which supports prices.
- [ ] 4. Apply the decision rules in references/decision-rules.md.
- [ ] 5. State SELL / SELL PART / HOLD, with a stop-loss price and a review date.

## Rules & gotchas
- Never recommend holding 100% of the stock: cash needs (labour, fertiliser) come first. Default: sell at least 30%.
- Quality (colour, bold size, moisture) moves the price more than the market trend. Ask for the grade.
- Storage beyond 3 months risks colour loss. Recommend a hold only with proper dry storage.
- This is decision support, not investment advice. Say so in one line.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks.

## More detail
- Decision rules → references/decision-rules.md
