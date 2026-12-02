---
name: coordinating-medical-value-travel
description: Prepares a treatment-cost estimate and travel pack for an international patient (Gulf, Africa, Maldives) coming to a Kochi hospital. It covers the package price, length of stay, the e-Medical visa document list, the attendant plan and a WhatsApp-ready summary for the family. Use when the user mentions an international patient, medical tourism, a treatment estimate, a patient from Oman/UAE/Maldives, e-medical visa or a cost quote for surgery.
metadata:
  persona: Hospital CEO / International patient desk
  sector: Healthcare & medical value travel
  risk: high
  mcp-tools: hospital-his.get_package_rates, fx-rates.get_rate
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Coordinating medical value travel

## When this applies
Planned procedures for international patients. OUT of scope: emergencies, and clinical decisions (always made by the treating doctor).

## Workflow
- [ ] 1. Capture the patient's country, procedure (as stated by the referring doctor), reports received, and the number of attendants.
- [ ] 2. Call `hospital-his.get_package_rates` for the procedure. Show the package plus a typical range for extras.
- [ ] 3. Call `fx-rates.get_rate` for the patient's home currency.
- [ ] 4. Prepare the document list from references/visa-and-travel.md.
- [ ] 5. Draft a WhatsApp summary for the family in plain English (Arabic on request).
- [ ] 6. A medical coordinator and the treating doctor approve before anything is sent.

## Rules & gotchas
- Never state a diagnosis, prognosis or success rate. Say "subject to the doctor's evaluation on arrival".
- Estimates are ranges, not promises. Always list what is excluded (ICU extension, implants upgrade, complications).
- Patient data is sensitive: share only via approved channels. Never paste reports into public tools.
- Plan the attendant's stay too. Families decide on comfort and trust, not just price.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks.

## More detail
- Visa and travel checklist → references/visa-and-travel.md
