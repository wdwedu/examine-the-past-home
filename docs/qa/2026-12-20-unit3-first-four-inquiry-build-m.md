# Build M — Unit 3 first four source-based inquiry lessons (December 20, 2026)

## Development status
This Unit 3 build is committed to a **separate review branch** from live `main`. Previously published Units 1–2, completed Grades 5–12, Black History curricula, and all approved course illustrations remain untouched. Four existing Unit 3 lessons were already present across curricula (in fact Native 1, Latin 1, Asian 2, Indian 1: **5 pre-existing Unit 3 lessons**); do not count them as new or rebuild them.

## New lessons and verified source anchors

| Curriculum | New Unit 3 lesson | Historic inquiry and named sources |
| --- | --- | --- |
| Native American | `fort-stanwix-1768-and-contested-boundaries` | 1768 Fort Stanwix boundary; [National Archives Indian treaty catalog](https://www.archives.gov/research/native-americans/treaties/catalog-links), [NPS boundary analysis](https://home.nps.gov/articles/000/1768-boundary-line-treaty-of-fort-stanwix.htm), [UK National Archives diplomatic map](https://www.nationalarchives.gov.uk/explore-the-collection/stories/anglo-indigenous-diplomacy-in-colonial-north-america/). Distinguishes named negotiators from unproven consent by other nations. |
| Latin American | `florentine-codex-and-mexica-perspectives` | 1520 Toxcatl violence vs 1575–77 Florentine Codex; [Smarthistory Indigenous-authored codex reading](https://smarthistory.org/toxcatl-massacre/), [collaborators analysis](https://smarthistory.org/bernardino-de-sahagun-and-collaborators-florentine-codex/), [Met chronology](https://www.metmuseum.org/toah/ht/08/canm.html). Avoids conflating Mexica and Tlaxcalan political positions. |
| Asian American | `wong-kim-ark-and-birthright-citizenship` | 1894 departure declaration, 1895 reentry dispute, 1898 ruling; [NARA document](https://www.archives.gov/san-francisco/highlights/wong-kim-ark), [Cornell Law](https://www.law.cornell.edu/wex/united_states_v._wong_kim_ark), [NARA editorial context](https://prologue.blogs.archives.gov/2024/05/22/aapi-exclusion-and-the-case-of-wong-kim-ark/). Does not conflate birthright citizenship with immigrant naturalization or end of exclusion. |
| Indian American | `luce-celler-act-1946-citizenship-and-limits` | 1923 Thind opinion versus 1946 naturalization reforms; [Cornell case text](https://www.law.cornell.edu/supremecourt/text/261/204), [U.S. Department of State](https://history.state.gov/milestones/1937-1945/chinese-exclusion-act-repeal), [National Indo-American Museum timeline](https://www.niam.org/galleries/the-long-and-winding-road/timeline/). Distinguishes legal eligibility, quotas, actual naturalization and later reforms. |

Each new lesson has eight existing-format instructional sections: Goals, Introduction, Guided Practice, Independent/Group Practice, Assessment, Closure, Extensions, Sources; approximate grades 6–8 reading scaffold, named source comparison, four original interactive checks, incorrect-feedback/reset, accessible form labels and a separate human-reviewed writing rubric (0–8).

## Inventory
Course-map Unit 3 section links added without removing any existing Unit 3 lesson. Total visible course lesson counts updated:
- Native American 15 → 16
- Latin American 14 → 15
- Asian American 16 → 17
- Indian American 11 → 12

## QA scope
Added a separate Chromium + WebKit workflow `.github/workflows/four-curricula-unit3-qa.yml` and script `scripts/check_four_curricula_unit3_browser.mjs`. The browser matrix checks 4 lessons × desktop/mobile (8 per engine): outline links, all eight sections, two or more named external sources, form labeling, 4/4 correct score, incorrect feedback, reset and keyboard tab order. **Verified PASS:** GitHub Actions run https://github.com/wdwedu/examine-the-past-home/actions/runs/50618171630 completed successfully in both Chromium and WebKit at commit `e7f2db4f782b0cb68a64d3921b412cbd44d2032f`. Each engine passed eight lesson viewport checks (four lessons × desktop/mobile), for 16 browser checks total. Functional success alone does not clear expert historical review, rights, or actual screen-reader hardware tests. A successful simulation does not certify actual VoiceOver/NVDA hardware, institutional content rights or independent specialist historian review.

## Release gate
- Draft Pull Request (to be created): Unit 3 branch `curricula/unit3-first-inquiry-2026-12-20` from `main`.
- No archive images, copyrighted transcription blocks or audio uploaded: references link to hosting institutions.
- These **four new lessons do not make all four Unit 3 units complete**. Existing unit outlines continue to say additional material in development. Do not merge until functional regression, source verification and a staged-release decision.
