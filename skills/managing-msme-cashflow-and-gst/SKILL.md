---
name: managing-msme-cashflow-and-gst
description: Produces a 30-day cash-flow and GST action plan for a Kerala MSME. It reads receivables and payables, flags overdue invoices against the MSME 45-day payment rule, prioritises collections and drafts polite reminder messages. Use when the user asks about cash flow, receivables, overdue payments, GST filing, the working-capital crunch, "who owes us money" or a CFO weekly review.
metadata:
  persona: CFO / Finance head / MSME owner
  sector: Finance (cross-industry)
  risk: high
  mcp-tools: msme-ledger.get_receivables, msme-ledger.get_payables
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Managing MSME cash flow and GST

## When this applies
Weekly or monthly cash reviews for micro, small and medium enterprises. OUT of scope: statutory audit and tax-litigation advice.

## Workflow
- [ ] 1. Call `msme-ledger.get_receivables` and `msme-ledger.get_payables`.
- [ ] 2. Bucket receivables: 0–30, 31–45, 46–90, 90+ days.
- [ ] 3. For customers who are large buyers with dues over 45 days, apply the MSME rules in references/msme-rules.md.
- [ ] 4. Rank collections by (amount × probability of collection) and focus on the top 5.
- [ ] 5. List the GST compliance dates for the month and the cash needed for them.
- [ ] 6. Draft reminder messages: friendly first, firm second. Never threatening.
- [ ] 7. A human (finance head) approves before any message is sent.

## Rules & gotchas
- Cash ≠ profit. Always show the 30-day closing cash, not just receivables.
- Never auto-send collection messages. Relationships in Kerala business circles are long and personal.
- Input tax credit depends on the supplier filing too. Flag suppliers who file late.
- Don't mix personal and business accounts in the analysis, even if the owner does.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks. Include the ageing table.

## More detail
- MSME payment rules and GST calendar → references/msme-rules.md
