import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const routes = {
  "native-american-history": ["living-native-nations-and-sovereignty", "haudenosaunee-confederacy-and-diplomacy", "clan-mothers-and-haudenosaunee-leadership", "cherokee-removal-treaty-and-protest", "boarding-schools-language-and-resilience", "zitkala-sa-citizenship-and-the-vote", "navajo-code-talkers-and-language-sovereignty", "alcatraz-occupation-and-native-self-determination", "nimiipuu-diplomacy-and-lewis-and-clark", "nimiipuu-flight-of-1877-and-the-meaning-of-home", "unit-1-evidence-check"],
  "latin-american-history": ["independence-and-whose-freedom", "the-haitian-revolution-and-emancipation", "brazil-independence-and-the-long-road-to-abolition", "tenochtitlan-and-indigenous-accounts-of-conquest", "the-great-inka-road-and-andean-communities", "mexican-muralism-and-public-memory", "panama-canal-west-indian-workers-and-the-gold-silver-rolls", "chile-1988-plebiscite-and-return-to-democracy", "potosi-silver-and-the-colonial-mita", "unit-1-evidence-check"],
  "asian-american-history": ["immigration-laws-and-community-response", "chinese-exclusion-and-family-records", "executive-order-9066-and-japanese-american-incarceration", "larry-itliong-and-the-delano-grape-strike", "vietnamese-refugee-journeys-and-community-memory", "filipino-world-war-ii-veterans-and-recognition", "vincent-chin-and-asian-american-civil-rights-organizing", "third-world-liberation-front-and-ethnic-studies", "chinese-railroad-workers-and-the-1867-strike", "korean-american-churches-and-community-life-in-hawaii", "angel-island-poetry-and-preserving-immigrant-voices", "unit-1-evidence-check"],
  "indian-american-history": ["bhagat-singh-thind-and-citizenship", "ghadar-movement-and-transnational-organizing", "dalip-singh-saund-and-congressional-representation", "the-1965-immigration-law-and-family-networks", "punjabi-mexican-families-and-early-california", "h-gobind-khorana-and-scientific-collaboration", "stockton-gurdwara-and-early-community-organizing", "first-days-oral-histories-and-indian-american-identity", "luce-celler-act-and-indian-american-citizenship-organizing", "unit-1-evidence-check"],
  "ap-us-history-preparation": ["writing-historical-arguments"],
  "ap-world-history-preparation": ["historical-comparison"],
  "ap-government-preparation": ["civic-argument"]
};
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const widths = [{ name: "desktop", width: 1280, height: 840 }, { name: "mobile", width: 390, height: 844 }];
let count = 0;
try {
  for (const viewport of widths) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    for (const [course, slugs] of Object.entries(routes)) {
      for (const slug of slugs) {
        const route = `lessons/curriculum/${course}/${slug}/`;
        const response = await page.goto(new URL(route, base).href, { waitUntil: "domcontentloaded", timeout: 20000 });
        assert.ok(response?.ok(), `${route}: HTTP failed`);
        const form = page.locator("form.etp-new-check");
        assert.equal(await form.count(), 1, `${route}: must have one assessment`);
        const questions = form.locator("[data-answer]");
        const expectedCount = course.startsWith("ap-") ? 1 : 7;
        assert.equal(await questions.count(), expectedCount, `${route}: incorrect exercise count`);
        for (let i = 0; i < expectedCount; i++) {
          const item = questions.nth(i);
          const answer = await item.getAttribute("data-answer");
          assert.ok(answer !== null, `${route}: answer absent`);
          const select = item.locator("select");
          if (await select.count()) await select.selectOption(answer);
          else await item.locator(`input[type=radio][value="${answer}"]`).check();
        }
        await form.locator('button[type="submit"]').click();
        const status = form.locator(".etp-result");
        await assert.equal((await status.textContent()).includes(`${expectedCount} of ${expectedCount} correct`), true,
          `${route}: perfect-score result missing`);
        assert.equal(await form.locator(".etp-feedback[data-result=correct]").count(), expectedCount,
          `${route}: missing correctness announcements`);
        await form.locator('button[type="reset"]').click();
        assert.equal(await status.textContent(), "", `${route}: reset must clear status`);
        assert.equal(await form.locator(".etp-feedback[data-result]").count(), 0,
          `${route}: reset must clear per-item feedback`);
        assert.equal(await form.locator("input:checked").count(), 0,
          `${route}: radio buttons must clear on reset`);
        const selected = form.locator("select");
        if (await selected.count()) {
          const values = await selected.evaluateAll(nodes => nodes.map(x => x.value));
          assert.ok(values.every(x => x === ""), `${route}: selects must reset`);
        }
        const first = questions.first(), correct = await first.getAttribute("data-answer");
        const radios = first.locator("input[type=radio]");
        const wrong = await radios.evaluateAll((nodes, correctValue) => nodes.map(n => n.value).find(v => v !== correctValue), correct);
        if (wrong !== undefined) {
          await first.locator(`input[value="${wrong}"]`).check();
          await form.evaluate(el => { el.noValidate = true; });
          await form.locator('button[type="submit"]').click();
          assert.equal((await status.textContent()).includes("0 of"), true,
            `${route}: empty or incorrect submission awarded points`);
          assert.equal(await first.locator(".etp-feedback[data-result=review]").count(), 1,
            `${route}: wrong-answer feedback absent`);
        }
        count++;
      }
    }
    await page.close();
  }
  console.log(`PASS ${count} browser assessments across ${widths.length} viewports; correct, incorrect, reset, and feedback paths verified`);
  console.log("Limits: Chromium only; external source availability, mobile Safari, screen readers and content accuracy require separate review.");
} finally {
  await browser.close();
}
