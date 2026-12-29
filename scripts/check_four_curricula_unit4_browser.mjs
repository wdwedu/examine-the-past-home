import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const browserType = process.env.ETP_BROWSER === "webkit" ? webkit : chromium;
const lessons = {
 "native-american-history":["horse-creek-treaty-1851-plains-nations","fort-laramie-1868-black-hills-treaty-claims"],
 "latin-american-history":["casta-paintings-colonial-mexico-family-race","sor-juana-colonial-mexico-womens-learning"],
 "asian-american-history":["little-tokyo-religion-business-community","japanese-language-schools-hawaii-tokushige-1927"],
 "indian-american-history":["bengali-harlem-seamen-and-family-networks","1965-immigration-law-indian-families-community-growth"]
};
const browser=await browserType.launch({headless:true,...(browserType===chromium?{args:["--no-sandbox"]}:{})});
const ok=r=>Boolean(r&&(r.ok()||r.status()===304));
let count=0;
try {
 for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
  const page=await browser.newPage({viewport,reducedMotion:"reduce"});
  for(const [course,slugs] of Object.entries(lessons)){
   for(const slug of slugs){
    const courseURL=`lessons/curriculum/${course}/`;
    const map=await page.goto(new URL(courseURL,base).href,{waitUntil:"domcontentloaded"});
    assert.ok(ok(map),`${course}: map HTTP ${map?.status()}`);
    const unit=(await page.content()).split(/<summary>4\./)[1]?.split("</details>")[0]||"";
    assert.ok(unit.includes(`href="${slug}/"`),`${course}: missing Unit 4 link`);
    const route=courseURL+slug+"/";
    const response=await page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
    assert.ok(ok(response),`${route}: lesson HTTP ${response?.status()}`);
    for(const id of ["goals","introduction","guided","independent","assessment","closure","extensions","sources"])
      assert.equal(await page.locator(`section#${id}`).count(),1,`${route}: missing ${id}`);
    assert.equal(await page.locator("main h1").count(),1,`${route}: H1 count`);
    assert.ok(await page.locator("#sources a[href^='https://']").count()>=2,`${route}: insufficient sources`);
    const unlabeled=await page.locator("main input:not([type=hidden]),main select,main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim()||(el.getAttribute("aria-labelledby")||"").trim()||[...el.labels||[]].some(l=>l.textContent.trim()))).map(el=>el.outerHTML.slice(0,150)));
    assert.deepEqual(unlabeled,[],`${route}: unlabeled fields`);
    const form=page.locator("#lesson-check");
    await form.locator('input[name=q1][value="1"]').check();
    await form.locator('input[name=q2][value="1"]').check();
    await form.locator('select[name=match]').selectOption("1");
    await form.locator('select[name=sequence]').selectOption("1");
    await page.locator("#check-answers").click();
    assert.ok((await page.locator("#score").innerText()).includes("4/4 correct"),`${route}: correct score`);
    await form.locator('button[type=reset]').click();
    assert.equal((await page.locator("#score").innerText()).trim(),"",`${route}: reset`);
    await form.locator('input[name=q1][value="0"]').check();
    await page.locator("#check-answers").click();
    assert.ok((await page.locator('[data-feedback=q1]').innerText()).includes("Review"),`${route}: wrong-answer feedback`);
    await page.locator("#check-answers").focus();
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: keyboard reset focus`);
    count++;
   }
  }
  await page.close();
 }
 console.log(`PASS ${count} ${browserType.name()} Unit 4 viewports; course map links, sections, citations, form labels, scores, feedback, reset and keyboard`);
} finally {await browser.close();}
