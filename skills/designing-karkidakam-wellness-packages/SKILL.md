---
name: designing-karkidakam-wellness-packages
description: Designs monsoon-season (Karkidakam, July–August) Ayurveda wellness packages for Kerala resorts and Ayurveda centres. It covers treatment schedules, pricing tiers, occupancy targets and the marketing angle for Gulf NRI families, domestic metro guests or European travellers. Use when the user asks about Ayurveda packages, monsoon tourism, off-season occupancy, Karkidakam chikitsa or resort pricing.
metadata:
  persona: Resort owner / Ayurveda centre MD
  sector: Wellness tourism
  risk: medium
  mcp-tools: resort-pms.get_occupancy, kerala-weather.get_monsoon_outlook
  output-sections: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks
---

# Designing Karkidakam wellness packages

## When this applies
Packages of 7, 14 or 21 nights during the monsoon at resorts or Ayurveda centres. OUT of scope: medical treatment claims and hospital admissions (use coordinating-medical-value-travel).

## Workflow
- [ ] 1. Identify the guest segment: Gulf NRI family, domestic metro professional, or European long-stay.
- [ ] 2. Call `resort-pms.get_occupancy` for July–August. Target: lift monsoon occupancy toward the peak-season average.
- [ ] 3. Call `kerala-weather.get_monsoon_outlook` for the district. Position the rain as the *feature*, not the problem.
- [ ] 4. Build 3 tiers from references/package-building-blocks.md (Essential / Signature / Immersive).
- [ ] 5. Price each tier: room + therapies + diet + doctor consults. Keep a 35%+ margin on Signature.
- [ ] 6. Write the marketing angle for the segment (one line each for WhatsApp, Instagram and the travel-agent email).

## Rules & gotchas
- Every package must include a doctor consultation on day 1. Therapies are prescribed, not sold off a menu.
- Never promise a cure or a medical outcome in copy. Use "rejuvenation", "wellbeing" and "traditional practice".
- Gulf NRI families travel around school holidays: offer family rooms and a kids' programme, not just couples.
- A minimum stay of 7 nights for therapy packages. Shorter stays dilute the result and the brand.

## Output format
ALWAYS use these four headings in this order: Recommendation, Numbers & data, Actions (next 7 days), Risks & checks. Include a small table of the 3 tiers.

## More detail
- Therapy and diet building blocks → references/package-building-blocks.md
