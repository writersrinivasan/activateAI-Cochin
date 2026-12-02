---
name: planning-monsoon-business-continuity
description: Builds a monsoon business-continuity plan for a Kerala factory, warehouse, hospital or office. It covers flood-risk triggers, stock relocation, power and data backup, staff safety and customer communication, using lessons from the 2018 Kerala floods. Use when the user asks about monsoon readiness, flood risk, Aluva/Periyar water levels, disaster plans, BCP or "what if it floods".
metadata:
  persona: MD / COO / Plant head
  sector: Cross-industry resilience
  risk: medium
  mcp-tools: kerala-weather.get_monsoon_outlook
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Planning monsoon business continuity

## When this applies
Any Kerala site exposed to heavy rain, river flooding or landslides. OUT of scope: insurance claim filing (separate Skill).

## Workflow
- [ ] 1. Capture the site profile: location, distance to the river, ground-floor stock value, critical machines, number of staff.
- [ ] 2. Call `kerala-weather.get_monsoon_outlook` for the district.
- [ ] 3. Set 3 trigger levels (Watch / Prepare / Act) using references/trigger-playbook.md.
- [ ] 4. For each trigger, list *who* does *what* within *how many hours*.
- [ ] 5. Check the data and power plan: offsite/cloud backup tested in the last 30 days, generator fuel for 72 hours.
- [ ] 6. Draft the customer and staff message templates (English + Malayalam).

## Rules & gotchas
- Plans fail on *who*, not *what*. Every action needs a named owner and a backup owner.
- Move stock up on the "Prepare" trigger, not at "Act". Roads close first.
- Dam-release alerts upstream can raise water levels within hours. Subscribe to official KSDMA/district alerts.
- Staff safety outranks assets, always. Never ask staff to stay on site at the "Act" level.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks. Include the 3-trigger table.

## More detail
- Trigger playbook and 2018 lessons → references/trigger-playbook.md
