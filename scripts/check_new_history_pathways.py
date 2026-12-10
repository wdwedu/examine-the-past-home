#!/usr/bin/env python3
"""Static release guard for new cultural history and independent advanced inquiry lessons.
Does not certify browser runtime, historical accuracy, copyrighted assets, or accessibility.
"""
from pathlib import Path
from html.parser import HTMLParser
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
courses = {
    "native-american-history": ["living-native-nations-and-sovereignty", "haudenosaunee-confederacy-and-diplomacy", "clan-mothers-and-haudenosaunee-leadership", "cherokee-removal-treaty-and-protest", "boarding-schools-language-and-resilience", "zitkala-sa-citizenship-and-the-vote", "navajo-code-talkers-and-language-sovereignty", "alcatraz-occupation-and-native-self-determination", "nimiipuu-diplomacy-and-lewis-and-clark", "nimiipuu-flight-of-1877-and-the-meaning-of-home"],
    "latin-american-history": ["independence-and-whose-freedom", "the-haitian-revolution-and-emancipation", "brazil-independence-and-the-long-road-to-abolition", "tenochtitlan-and-indigenous-accounts-of-conquest", "the-great-inka-road-and-andean-communities", "mexican-muralism-and-public-memory", "panama-canal-west-indian-workers-and-the-gold-silver-rolls", "chile-1988-plebiscite-and-return-to-democracy", "potosi-silver-and-the-colonial-mita"],
    "asian-american-history": ["immigration-laws-and-community-response", "chinese-exclusion-and-family-records", "executive-order-9066-and-japanese-american-incarceration", "larry-itliong-and-the-delano-grape-strike", "vietnamese-refugee-journeys-and-community-memory", "filipino-world-war-ii-veterans-and-recognition", "vincent-chin-and-asian-american-civil-rights-organizing", "third-world-liberation-front-and-ethnic-studies", "chinese-railroad-workers-and-the-1867-strike", "korean-american-churches-and-community-life-in-hawaii", "angel-island-poetry-and-preserving-immigrant-voices"],
    "indian-american-history": ["bhagat-singh-thind-and-citizenship", "ghadar-movement-and-transnational-organizing", "dalip-singh-saund-and-congressional-representation", "the-1965-immigration-law-and-family-networks", "punjabi-mexican-families-and-early-california", "h-gobind-khorana-and-scientific-collaboration", "stockton-gurdwara-and-early-community-organizing", "first-days-oral-histories-and-indian-american-identity", "luce-celler-act-and-indian-american-citizenship-organizing"],
}
advanced = {
    "ap-us-history-preparation": "writing-historical-arguments",
    "ap-world-history-preparation": "historical-comparison",
    "ap-government-preparation": "civic-argument",
}
sections = {"goals", "introduction", "guided", "independent", "assessment", "closure", "extensions", "sources"}
errors = []

class Inspect(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.forms = 0
        self.inputs = []
        self.scripts = []
        self.links = []
        self.fields = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag == "form": self.forms += 1
        if "data-answer" in a: self.fields += 1
        if tag == "script" and "src" in a: self.scripts.append(a["src"])
        if tag == "a" and "href" in a: self.links.append(a["href"])

for name, slug in [(name, slug) for name, slugs in courses.items() for slug in slugs] + list(advanced.items()):
    path = ROOT / "lessons" / "curriculum" / name / slug / "index.html"
    if not path.exists():
        errors.append(f"Missing complete lesson: {path.relative_to(ROOT)}")
        continue
    html = path.read_text(encoding="utf-8")
    doc = Inspect()
    doc.feed(html)
    duplicate_ids = sorted({x for x in doc.ids if doc.ids.count(x) > 1})
    if duplicate_ids: errors.append(f"{name}/{slug}: duplicate HTML ids: {duplicate_ids}")
    missing = sections - set(doc.ids)
    if missing: errors.append(f"{name}/{slug}: missing instructional sections: {sorted(missing)}")
    if doc.forms < 1 or doc.fields < (7 if name in courses else 1):
        errors.append(f"{name}/{slug}: missing or incomplete self-check")
    if not any("etp-new-history-pathways-checks.js" in x for x in doc.scripts):
        errors.append(f"{name}/{slug}: missing shared assessment controller")
    if re.search(r"Lesson in Development|independent learning preview", html, re.I):
        errors.append(f"{name}/{slug}: old incomplete-lesson wording")
    for href in doc.links:
        if href.startswith(("http:", "https:", "#", "mailto:")): continue
        if href.startswith("javascript:"):
            errors.append(f"{name}/{slug}: forbidden javascript link")
            continue
        dest = path.parent / href.split("#")[0].split("?")[0]
        if not dest.exists(): errors.append(f"{name}/{slug}: broken local href: {href}")
    if name in courses:
        overview = ROOT / "lessons" / "curriculum" / name / "index.html"
        if not overview.exists():
            errors.append(f"{name}: missing two-semester course directory")
        else:
            contents = overview.read_text(encoding="utf-8")
            for i in range(1, 9):
                if not re.search(r"<summary>\s*" + str(i) + r"\.", contents):
                    errors.append(f"{name}: unit {i} missing from course map")
            if slug + "/" not in contents: errors.append(f"{name}: course overview does not link to pilot")
    else:
        overview = ROOT / "lessons" / "curriculum" / name / "index.html"
        contents = overview.read_text(encoding="utf-8")
        if "Not an Authorized AP Course" not in contents:
            errors.append(f"{name}: independent preparation disclaimer missing")
        if not re.search(r'href="' + re.escape(slug) + r'/".*?Complete Practice Lesson', contents):
            errors.append(f"{name}: complete advanced practice link not labeled")
        if not re.search(r"not a school course, an authorized AP course|not an authorized AP course", html, re.I):
            errors.append(f"{name}/{slug}: missing learner-facing independence clarification")

# Guard against returning to a sparse two-semester map: every unit now has a real lesson.
for course in courses:
    overview_text = (ROOT / "lessons" / "curriculum" / course / "index.html").read_text(encoding="utf-8")
    for unit in range(1, 9):
        start = overview_text.find(f"<summary>{unit}.")
        end = overview_text.find("</details>", start) if start >= 0 else -1
        if start < 0 or end < 0:
            errors.append(f"{course}: unit {unit} markup missing")
            continue
        unit_text = overview_text[start:end]
        if not re.search(r'<a[^>]+class="etp-action"[^>]+href="[^"]+/"', unit_text):
            errors.append(f"{course}: unit {unit} has no linked complete lesson")

# Check original formative unit checkpoints separately from full eight-section lessons.
for course in courses:
    checkpoint = ROOT / "lessons" / "curriculum" / course / "unit-1-evidence-check" / "index.html"
    if not checkpoint.exists():
        errors.append(f"{course}: missing Unit 1 evidence checkpoint")
        continue
    checkpoint_html = checkpoint.read_text(encoding="utf-8")
    parsed = Inspect()
    parsed.feed(checkpoint_html)
    if parsed.forms != 1 or parsed.fields != 7:
        errors.append(f"{course}: Unit 1 checkpoint must have seven scoreable questions")
    for section in ("research", "self-check", "writing", "project", "reflection"):
        if section not in parsed.ids:
            errors.append(f"{course}: Unit 1 checkpoint missing {section}")
    if not any("etp-new-history-pathways-checks.js" in x for x in parsed.scripts):
        errors.append(f"{course}: Unit 1 checkpoint missing assessment engine")
    overview = (ROOT / "lessons" / "curriculum" / course / "index.html").read_text(encoding="utf-8")
    start = overview.find("<summary>1.")
    end = overview.find("</details>", start)
    if start < 0 or end < 0 or 'href="unit-1-evidence-check/"' not in overview[start:end]:
        errors.append(f"{course}: Unit 1 checkpoint not linked from its unit")

hub = (ROOT / "lessons" / "index.html").read_text(encoding="utf-8")
for name in courses:
    if f"curriculum/{name}/" not in hub:
        errors.append(f"History Hub not linked to {name}")

shared = ROOT / "assets" / "etp-new-history-pathways-checks.js"
if not shared.exists() or "addEventListener" not in shared.read_text(encoding="utf-8"):
    errors.append("Missing functioning shared quiz/check engine")

if errors:
    for error in errors: print("FAIL", error)
    print(f"NEW HISTORY PATHWAY QA FAILED: {len(errors)} error(s)")
    sys.exit(1)
print("PASS: 42 complete learning modules, 4 eight-unit semester maps, course navigation, quiz structures and AP independence labels")
print("LIMIT: Static file checks only. Deployed browser, scoring behavior, historical claims, screen readers, and external source URLs require separate QA.")
