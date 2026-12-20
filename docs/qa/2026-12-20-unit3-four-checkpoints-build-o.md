# Build O — Four Unit 3 Formative Evidence Checkpoints (December 20, 2026)

## New instructional deliverables
Four completed Unit 3 formative checkpoints were added to the active development branch and linked under the **Unit 3** dropdown in each course outline. They do **not** modify the published Units 1–2, Grades 5–12, AP, African/African American curricula or course artwork. This adds four assessments, not four more lessons; published lesson inventories remain Native American 17, Latin American 16, Asian American 18 and Indian American 13.

| Curriculum | Checkpoint route | Sources and historical inquiry |
| --- | --- | --- |
| Native American History | `lessons/curriculum/native-american-history/unit-3-evidence-check/` | 1768 Fort Stanwix treaty and 1836 Cherokee protest petition; distinguishes negotiators' formal agreements, affected nations' consent and later removal. [NARA treaty catalog](https://www.archives.gov/research/native-americans/treaties/catalog-links), [Smithsonian NMAI resistance](https://americanindian.si.edu/nk360/removal-cherokee/resisting-removal.html), [NPS Fort Stanwix](https://home.nps.gov/articles/000/1768-boundary-line-treaty-of-fort-stanwix.htm). |
| Latin American History | `lessons/curriculum/latin-american-history/unit-3-evidence-check/` | Nahua-authored Florentine Codex in the 1570s versus 1520 conquest events and Micaela Bastidas's eighteenth-century Andean leadership. [Smarthistory codex](https://smarthistory.org/bernardino-de-sahagun-and-collaborators-florentine-codex/), [Toxcatl](https://smarthistory.org/toxcatl-massacre/), [UC Berkeley rebellion](https://clacs.berkeley.edu/peru-reflections-tupac-amaru). |
| Asian American History | `lessons/curriculum/asian-american-history/unit-3-evidence-check/` | Yick Wo's 1886 equal protection against discriminatory enforcement versus Wong Kim Ark's 1898 citizenship by birth, in exclusion era. [Cornell Law 1886 opinion](https://www.law.cornell.edu/supremecourt/text/118/356), [NARA Wong Kim Ark file](https://www.archives.gov/san-francisco/highlights/wong-kim-ark), [Cornell law 1898](https://www.law.cornell.edu/wex/united_states_v._wong_kim_ark). |
| Indian American History | `lessons/curriculum/indian-american-history/unit-3-evidence-check/` | 1923 Thind restriction, India League advocacy, limited eligibility and quotas under 1946 Luce–Celler Act. [Cornell 1923 opinion](https://www.law.cornell.edu/supremecourt/text/261/204), [U.S. House history](https://history.house.gov/Exhibitions-and-Publications/APA/Historical-Essays/Exclusion-to-Inclusion/Overturning-Exclusion-Limiting-Immigration/), [National Indo-American Museum timeline](https://www.niam.org/galleries/the-long-and-winding-road/timeline/). |

## Assessments and usability
- Each checkpoint includes a named historical-source investigation, **7 auto-graded items** (2 differentiated source-reasoning multiple-choice, 2 differentiated vocabulary matches, 3 inquiry-order choices), feedback linked to source evidence, all-correct and wrong-answer scoring, Reset, and a separately teacher-reviewed **0–8-point writing argument**.
- Each contains an independent source comparison project, historical reflection, item-level creator/date and source limitations, and labeled interactive fields with keyboard-accessible controls.
- Reuses established, tested `assets/etp-new-history-pathways-checks.js`; avoids introducing an incompatible assessment backend. These are **formative** checks, not an end-of-unit summative exam.

## Testing and release gate
Expanded `scripts/check_four_curricula_unit3_browser.mjs` to cover **8 new Unit 3 lessons plus 4 Unit 3 formative checkpoints** × two viewports (desktop, mobile) × two engines (Chromium, WebKit): **24 checks per browser, 48 total**. Tests outline routes, assessment responses (7/7 and deliberately one wrong 6/7), feedback, reset, form labels, writing, and keyboard navigation.

**Automated run status:** check GitHub Actions workflow at this commit before marking verified. Earlier Build N Unit 3 regression passed; this expansion is new.

**Publication remains blocked until:** expanded CI passes, historical-claim and external source links reviewed, rights/attribution and accessibility review completed, staged release decision taken. No third-party archival images/audio or protected transcripts reproduced. Unit 3 PR #11 remains unmerged; main and live website remain unchanged by this build.

## Review
- [Unit 3 Draft Pull Request #11](https://github.com/wdwedu/examine-the-past-home/pull/11)
- [Unit 3 automated workflow](https://github.com/wdwedu/examine-the-past-home/actions/workflows/four-curricula-unit3-qa.yml)
