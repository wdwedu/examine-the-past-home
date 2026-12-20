import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const engine = process.env.ETP_BROWSER === "webkit" ? webkit : chromium;
const slugs = {
  "native-american-history": ["fort-stanwix-1768-and-contested-boundaries", "cherokee-petitions-and-removal-resistance"],
  "latin-american-history": ["florentine-codex-and-mexica-perspectives", "micaela-bastidas-and-andean-resistance"],
  "asian-american-history": ["wong-kim-ark-and-birthright-citizenship", "yick-wo-equal-protection-1886"],
  "indian-american-history": ["luce-celler-act-1946-citizenship-and-limits", "jj-singh-india-league-citizenship-campaign"],
};
const browser = await engine.launch({headless:true,...(engine === chromium ? {args:["--no-sandbox"]} : {})});
const ok = x => Boolean(x && (x.ok() || x.status() === 304));
let count=0;
try {
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]) {
    const page=await browser.newPage({viewport,reducedMotion:"reduce"});
    for(const [course,lessonSlugs] of Object.entries(slugs)) {
      for(const slug of lessonSlugs) {
      const root=`lessons/curriculum/${course}/`;
      const map=await page.goto(new URL(root,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(ok(map),`${course}: course map HTTP ${map?.status()}`);
      const unit3=(await page.content()).split(/<summary>3\./)[1]?.split("</details>")[0]||"";
      assert.ok(unit3.includes(`href="${slug}/"`),`${course}: missing Unit 3 link`);
      const route=root+slug+"/";
      const response=await page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(ok(response),`${route}: page HTTP ${response?.status()}`);
      for(const name of ["goals","introduction","guided","independent","assessment","closure","extensions","sources"]) {
        assert.equal(await page.locator(`main section#${name}`).count(),1,`${route}: ${name} not found`);
      }
      assert.equal(await page.locator("main h1").count(),1,`${route}: wrong heading count`);
      assert.ok(await page.locator("#sources a[href^='https://']").count()>=2,`${route}: insufficient item-level sources`);
      const unnamed=await page.locator("main input:not([type=hidden]),main select,main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim() || (el.getAttribute("aria-labelledby")||"").trim() || [...el.labels||[]].some(x=>x.textContent.trim()))).map(x=>x.outerHTML.slice(0,120)));
      assert.deepEqual(unnamed,[],`${route}: unlabeled fields`);
      const f=page.locator("#lesson-check");
      await f.locator('input[name=q1][value="1"]').check();
      await f.locator('input[name=q2][value="1"]').check();
      await f.locator('select[name=match]').selectOption("1");
      await f.locator('select[name=sequence]').selectOption("1");
      await page.locator("#check-answers").click();
      assert.ok((await page.locator("#score").innerText()).includes("4/4 correct"),`${route}: scoring failure`);
      await f.locator('button[type=reset]').click();
      assert.equal((await page.locator("#score").innerText()).trim(),"",`${route}: reset failure`);
      await f.locator('input[name=q1][value="0"]').check();
      await page.locator("#check-answers").click();
      assert.ok((await f.locator('[data-feedback=q1]').innerText()).includes("Review"),`${route}: wrong-answer feedback failure`);
      await page.locator("#check-answers").focus();
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: reset keyboard navigation failure`);
      count++;
      }
    }
    await page.close();
  }
  console.log(`PASS ${count} ${engine.name()} Unit 3 viewports: links, sections, sources, labels, 4/4, incorrect feedback, reset and keyboard`);
  console.log("Limitations: WebKit emulation does not certify VoiceOver, mobile Safari hardware, historical scholarship or reuse rights.");
} finally {await browser.close();}
