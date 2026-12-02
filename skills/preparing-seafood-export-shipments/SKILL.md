---
name: preparing-seafood-export-shipments
description: Checks whether a frozen seafood consignment from a Kochi or Aroor processing unit is ready to ship, maps the compliance documents, picks a sailing from Kochi ICTT Vallarpadam and estimates the cash-flow impact. Use when the user asks about shrimp, squid or fish exports, an EU/US/Japan seafood order, container readiness, health certificates or "can we ship next week".
metadata:
  persona: CFO / COO · Seafood processor
  sector: Marine exports
  risk: high
  mcp-tools: kochi-port.get_vessel_schedule, fx-rates.get_rate
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Preparing seafood export shipments

## When this applies
Frozen or chilled seafood consignments leaving Kerala by sea. OUT of scope: live/fresh air-freight, domestic sales.

## Workflow
- [ ] 1. Identify buyer market (EU / US / Japan / Middle East) and product (e.g. vannamei shrimp, squid rings).
- [ ] 2. Check the compliance checklist for that market in references/compliance-by-market.md.
- [ ] 3. Call `kochi-port.get_vessel_schedule` for the destination. Pick the sailing whose **document cut-off** (not departure) is at least 72 hours after lab results are expected.
- [ ] 4. Call `fx-rates.get_rate` for the invoice currency and estimate INR realisation.
- [ ] 5. Estimate working-capital gap = production cost paid now − advance received; flag if gap > 30 days of payroll.
- [ ] 6. Produce the output below. A CFO must approve before any booking is confirmed (maker-checker).

## Rules & gotchas
- Never confirm a booking before the antibiotic-residue lab report is in hand: a rejected EU container is a total loss plus a listing risk for the plant.
- Use the **document cut-off**, not the vessel departure date: missing cut-off rolls the box to the next sailing.
- EU consignments must come from an EIC-approved establishment: check approval before quoting.
- Quote FX as "indicative": the realisation rate depends on the bank's rate on the day the bill is negotiated.
- Reefer plug-in at the terminal is charged per day: early gate-in costs money.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks.

## More detail
- Market-wise compliance → references/compliance-by-market.md
- Cash-flow rules of thumb → references/cashflow-rules.md
