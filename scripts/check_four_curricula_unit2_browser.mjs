import assert from "node:assert/strict";
import { chromium } from "playwright";

/** Source-specific Unit 2 inquiry smoke checks. Browser behavior, not historian/rights certification. */
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const lessons = {
  "native-american-history": ["two-row-wampum-and-diplomatic-memory","haudenosaunee-language-revitalization-and-community-knowledge"],
  "latin-american-history": ["inka-khipu-and-recordkeeping","mesoamerican-ballgame-and-archaeological-evidence"],
  "asian-american-history": ["railroad-camp-archaeology-and-worker-memory","chinese-merchants-and-the-butte-boycott"],
  "indian-american-history": ["sowan-singh-and-the-1913-arrival-investigations","stockton-gurdwara-and-early-indian-community-life"],
};
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
let checks=0;
try {
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const page=await browser.newPage({viewport,reducedMotion:"reduce"});
    for(const [course,slugs] of Object.entries(lessons)){
      for (const slug of slugs){
      const map=await page.goto(new URL(`lessons/curriculum/${course}/`,base).href);
      assert.ok(map?.ok(), `${course}: course outline unavailable`);
      const mapHtml=await page.content();
      const unit2=mapHtml.split(/<summary>2\./)[1]?.split("</details>")[0] || "";
      assert.ok(unit2.includes(`href="${slug}/"`), `${course}: Unit 2 does not link lesson`);
      const route=`lessons/curriculum/${course}/${slug}/`;
      const response=await page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(response?.ok(), `${route}: missing page`);
      for(const section of ["goals","introduction","guided","independent","assessment","closure","extensions","sources"]){
        assert.equal(await page.locator(`#${section}`).count(),1,`${route}: missing ${section}`);
      }
      assert.equal(await page.locator("main h1").count(),1,`${route}: expected one main heading`);
      assert.ok(await page.locator("#sources a[href^='https://']").count()>=2,`${route}: too few named sources`);
      const unnamed=await page.locator("main input:not([type=hidden]), main select, main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim() || (el.getAttribute("aria-labelledby")||"").trim() || [...el.labels||[]].some(x=>x.textContent.trim().length>0))).map(el=>el.outerHTML.slice(0,160)));
      assert.deepEqual(unnamed,[],`${route}: missing form control labels`);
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
      assert.ok((await form.locator('[data-feedback=q1]').innerText()).includes("Review"),`${route}: wrong-answer feedback`);
      const check=page.locator("#check-answers");
      await check.focus();
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: keyboard reset reachability`);
      checks++;
      }
    }
    await page.close();
  }
  console.log(`PASS ${checks} new Unit 2 lesson-viewports; maps, sections, evidence links, labels, scoring, feedback, reset and tab order.`);
  console.log("Limitations: this does not certify external link uptime, museum image rights, historical interpretations, mobile Safari or assistive technology.");
}finally{await browser.close();}
