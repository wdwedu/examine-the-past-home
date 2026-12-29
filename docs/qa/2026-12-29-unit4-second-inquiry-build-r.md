# Build R — Second Unit 4 source-inquiry expansion (December 29, 2026)

## Scope and preservation
Four new original Unit 4 inquiry lessons were added in the existing draft Unit 4 Pull Request #12, one per curriculum. The first four new Unit 4 lessons and the **four already-existing Unit 4 lessons** remain unchanged. No finished Units 1–3, Grade 5–12 lessons, Black History material or approved artwork were replaced. The four-course aggregate count is **72 lessons** across all units, not 72 Unit 4 lessons.

## New historical inquiries
| Curriculum | New lesson route | Verified anchor and historical limits |
|---|---|---|
| Native American | `fort-laramie-1868-black-hills-treaty-claims` | [NARA 1868 treaty text](https://www.archives.gov/milestone-documents/fort-laramie-treaty), [NARA Sioux Treaty of 1868 educator guide](https://www.archives.gov/education/lessons/sioux-treaty), [NARA supporting documents](https://www.archives.gov/research/native-americans/treaties/supporting-documentation). Separates 1868 from 1851 Horse Creek Treaty and promised Black Hills protections from later implementation. |
| Latin American | `sor-juana-colonial-mexico-womens-learning` | [Mexican Ministry of Education Sor Juana's *Respuesta*](https://bdchamakes.sep.gob.mx/epub-reader/respuestaSor.html), [Library of Congress scholarly description (Oct. 2026)](https://blogs.loc.gov/loc/2026/10/sor-juana-the-17th-century-nun-who-became-a-mexican-and-feminist-icon/), [Cervantes Virtual catalog](https://www.cervantesvirtual.com/obra/obras-escogidas-2011/). The original 1691 argument and modern editorial transcriptions are distinct, and her experience cannot represent every colonial woman. |
| Asian American | `japanese-language-schools-hawaii-tokushige-1927` | [1927 Supreme Court opinion, Cornell LII](https://www.law.cornell.edu/supremecourt/text/273/284), [Densho Japanese language schools](https://encyclopedia.densho.org/Japanese_language_schools/), [govinfo official opinion PDF](https://www.govinfo.gov/content/pkg/USREPORTS-273/pdf/USREPORTS-273-284.pdf). The ruling protected private language schooling from the particular territorial restrictions challenged; do not conflate it with later WWII incarceration or an end to discrimination. |
| Indian American | `1965-immigration-law-indian-families-community-growth` | [USCIS Post-War Years](https://www.uscis.gov/about-us/our-history/overview-of-ins-history/post-war-years), [NARA 1965 immigration act](https://prologue.blogs.archives.gov/2013/11/13/records-of-rights-vote-the-immigration-act/), [U.S. House historical analysis](https://history.house.gov/Exhibitions-and-Publications/APA/Historical-Essays/Exclusion-to-Inclusion/Overturning-Exclusion-Limiting-Immigration/). Replacing national-origins quotas with family/skills preferences was not automatic admission or citizenship. |

All four pages have eight pedagogical lesson sections, named sources with dates/purpose/evidence limits, a four-item interactive historical inquiry, incorrect feedback/reset, and independent writing task with a teacher-reviewed rubric. No third-party imagery, audio, or protected archival scans are copied.

## Course inventory
Native American **19**, Latin American **18**, Asian American **20**, Indian American **15**; **72 total** across courses.

## QA and publication gate
- Updated `scripts/check_four_curricula_unit4_browser.mjs` to test **8 new Unit 4 lessons × 2 viewport sizes × 2 browser engines = 32 checks overall**, covering course map links, all eight sections, citations, labeled form fields, 4/4 correct score, deliberately incorrect feedback, reset, Tab keyboard navigation.
- Current script revision `fe863849beaf049a5825019b48d690e657bb71e9`. Verify GitHub Actions results before claiming pass.
- Unit 4 remains **draft, not published**. Final Unit 4 formative checkpoints and full-course source/rights/accessibility review are outstanding. Automated Chromium/WebKit does not establish formal screen-reader certification.
- [Draft Unit 4 PR #12](https://github.com/wdwedu/examine-the-past-home/pull/12).
