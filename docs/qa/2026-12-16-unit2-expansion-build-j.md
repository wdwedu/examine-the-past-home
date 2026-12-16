# Build J — Unit 2 Expansion and Release Guardrails (December 16, 2026)

## Changes made
Expanded four Unit 2 curricula, **one additional existing-map-linked and full eight-section lesson per course**, while keeping previous Unit 2 lessons and reviewed Unit 1 work intact.

| Curriculum | New lesson | Key source evidence | Historical limitation |
|---|---|---|---|
| Native American | [Haudenosaunee Language Revitalization and Community Knowledge](../../lessons/curriculum/native-american-history/haudenosaunee-language-revitalization-and-community-knowledge/index.html) | [Cornell partnership description](https://einhorn.cornell.edu/recipient/supporting-the-resurgence-of-haudenosaunee-languages/), [Smithsonian NMAI educator guide](https://americanindian.si.edu/nk360/resources/Haudenosaunee-Guide-for-Educators.cshtml) | Academic program descriptions are not nation-specific census counts or substitutes for all community voices. |
| Latin American | [The Mesoamerican Ballgame and Archaeological Evidence](../../lessons/curriculum/latin-american-history/mesoamerican-ballgame-and-archaeological-evidence/index.html) | [Smithsonian NMAI item-level vessel](https://americanindian.si.edu/collections-search/object/ark%3A/65665/ws69324279b55154a4aa39d409c23de69a7), [Met museum interpretation](https://www.metmuseum.org/essays/the-mesoamerican-ballgame), NMAI bas-relief | Do not conflate different Mesoamerican societies' rules or assume all games ended in sacrifice. |
| Asian American | [Chinese Merchants and the Butte Boycott](../../lessons/curriculum/asian-american-history/chinese-merchants-and-the-butte-boycott/index.html) | [NARA affidavit and boycotters' flyers](https://www.archives.gov/education/lessons/chinese-boycott), [1882 Act](https://www.archives.gov/milestone-documents/chinese-exclusion-act) | A hostile flyer is advocacy, not a neutral portrayal of merchants; legal classes varied. |
| Indian American | [Stockton Gurdwara and Early Indian American Community Life](../../lessons/curriculum/indian-american-history/stockton-gurdwara-and-early-indian-community-life/index.html) | [Stockton Gurdwara's own history](https://www.stocktongurdwara.org/history), [UC Davis Punjabi and Sikh Diaspora archive](https://punjabidiaspora.ucdavis.edu/contributions/religion/stockton-temple/), [SAADA c.1910 catalog](https://www.saada.org/explore/archive/items/20230620-7730) | Not every Indian American was Sikh or attended this institution. |

### Instructional quality
- New lessons include Goals, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions and Sources, broadly 6th–8th-grade reading support, compare two named evidence records, appropriate caveats, four-question interactive formative self-check, specific correct and incorrect response feedback, reset and teacher-reviewed 0–8-point historical argument.
- No historical photographs, media, SAADA archive images or museum imagery copied or embedded; linked sources only.
- Existing approved course imagery, grades 5–12, Unit 1 material, and other course pages remain untouched.

### Current linked lesson counts
- Native American History 14 → **15**.
- Latin American History 13 → **14**.
- Asian American History 15 → **16**.
- Indian American History 10 → **11**.

### QA
Updated `scripts/check_four_curricula_unit2_browser.mjs` to exercise **eight Unit 2 lessons × two Chromium viewport sizes** instead of four. It asserts Unit 2 outline links, eight sections, source hyperlinks, heading and input labeling, answer correctness, incorrect feedback, reset and keyboard tab reachability. **Verified passing:** GitHub Actions Unit 2 browser QA on commit `8f2623bb89c972ba1775d8f5943cca0b4a90dbd7` passed: https://github.com/wdwedu/examine-the-past-home/actions/runs/49814246472 . The job log explicitly reports: `PASS 16 new Unit 2 lesson-viewports; maps, sections, evidence links, labels, scoring, feedback, reset and tab order.` A subsequent workflow after documentation commit `63b24b80` also returned success: https://github.com/wdwedu/examine-the-past-home/actions/runs/49814292144 . Earlier Unit 1 browser regression on the same Unit 2 branch passed: https://github.com/wdwedu/examine-the-past-home/actions/runs/49814246315 . These tests do not establish external document rights, accurate historical interpretation, or iOS assistive-technology certification.

### Release decision
Keep [Unit 2 PR #10](https://github.com/wdwedu/examine-the-past-home/pull/10) as draft based on [Unit 1 PR #9](https://github.com/wdwedu/examine-the-past-home/pull/9). Neither is merged or deployed. Source permission/authenticity, actual iOS Safari and assistive-technology checks, and end-of-unit assessments remain open. Complete and verify those before advising public release. Unit 2 remains in development and should not be described as a finished two-semester course.
