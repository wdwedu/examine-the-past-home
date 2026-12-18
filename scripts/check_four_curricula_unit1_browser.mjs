import assert from "node:assert/strict";
import { chromium } from "playwright";

/** Dedicated PR gate for all Unit 1 lessons in the four new history curricula.
 * Tests actual DOM controls in desktop/mobile Chromium, including older shared-engine pages.
 * Not a historical fact-check, mobile Safari or screen-reader certification.
 */
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const unitOne = {
  "native-american-history": [
    "living-native-nations-and-sovereignty",
    "tribal-governments-in-the-present",
    "homelands-maps-and-nation-names",
    "treaties-as-ongoing-relationships"
  ],
  "latin-american-history": [
    "mapping-regions-and-languages",
    "caribbean-networks-and-connections",
    "indigenous-and-afro-latin-sources",
    "codex-mendoza-reading-a-historical-source"
  ],
  "asian-american-history": [
    "american-born-generations-and-belonging",
    "pacific-islander-distinct-histories",
    "migration-maps-and-family-records",
    "census-categories-and-asian-american-identity"
  ],
  "indian-american-history": [
    "early-maritime-encounters-and-trade",
    "south-asia-and-indian-american-identities",
    "south-asian-arrivals-before-1923",
    "vivekananda-1893-chicago-early-cultural-exchange"
  ]
};
const newAnswers = {
  "codex-mendoza-reading-a-historical-source": 1,
  "census-categories-and-asian-american-identity": 2,
  "vivekananda-1893-chicago-early-cultural-exchange": 1,
};
const browser = await chromium.launch({headless:true,args:["--no-sandbox"]});
let checked=0;
try {
  for (const viewport of [{name:"desktop",width:1280,height:800},{name:"mobile",width:390,height:844}]) {
    const page = await browser.newPage({viewport,reducedMotion:"reduce"});
    for (const [course,lessons] of Object.entries(unitOne)) {
      const indexPath = `lessons/curriculum/${course}/`;
      const indexResponse=await page.goto(new URL(indexPath,base).href);
      assert.ok(indexResponse?.ok(), `${course}: course map not available`);
      const indexHtml=await page.content();
      const unitSection=indexHtml.split(/<summary>1\./)[1]?.split("</details>")[0]||"";
      for (const slug of lessons) {
        assert.ok(unitSection.includes(`href="${slug}/"`),`${course}: Unit 1 missing ${slug}`);
        const route=`${indexPath}${slug}/`;
        const response=await page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
        assert.ok(response?.ok(),`${route}: HTTP failed`);
        for(const section of ["goals","introduction","guided","independent","assessment","closure","extensions","sources"]){
          assert.equal(await page.locator(`#${section}`).count(),1,`${route}: missing ${section}`);
        }
        // Static link hygiene in the displayed evidence sections: useful names and safe destinations.
        const evidenceLinks=page.locator("#guided a[href], #sources a[href], .etp-source-provenance a[href]");
        for(const anchor of await evidenceLinks.all()){
          const href=await anchor.getAttribute("href");
          const name=(await anchor.innerText()).trim();
          assert.ok(href && (/^https?:\/\//i.test(href) || href.startsWith("../") || href.startsWith("#")), `${route}: unexpected evidence link destination ${href}`);
          assert.ok(name.length>2, `${route}: evidence link missing descriptive text ${href}`);
          if((await anchor.getAttribute("target"))==="_blank"){
            const rel=((await anchor.getAttribute("rel"))||"").split(/\s+/);
            assert.ok(rel.includes("noopener") && rel.includes("noreferrer"), `${route}: new-tab evidence link missing rel protections`);
          }
        }
        // Basic accessibility smoke check: one page title, meaningful names for form fields.
        assert.equal(await page.locator("main h1").count(),1,`${route}: expected one main heading`);
        const unnamedFields=await page.locator("main input:not([type=hidden]), main select, main textarea").evaluateAll(nodes=>nodes.filter(node=>!((node.getAttribute("aria-label")||"").trim() || (node.getAttribute("aria-labelledby")||"").trim() || [...node.labels||[]].some(label=>label.textContent.trim().length>0))).map(node=>node.outerHTML.slice(0,160)));
        assert.deepEqual(unnamedFields,[],`${route}: form field(s) without a visible or programmatic label`);
        const form=page.locator("form").first();
        if (slug==="living-native-nations-and-sovereignty"){
          const items=form.locator("[data-answer]");
          assert.equal(await items.count(),7,`${route}: legacy assessment length`);
          for(let n=0;n<7;n++){
            const item=items.nth(n),answer=await item.getAttribute("data-answer");
            if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
            else await item.locator(`input[type="radio"][value="${answer}"]`).check();
          }
          await form.locator('button[type="submit"]').click();
          assert.ok((await form.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${route}: original grading failed`);
          await form.locator('button[type="reset"]').click();
          assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${route}: original reset failed`);
        }else if(Object.hasOwn(newAnswers,slug)){
          assert.equal(await page.locator("#history-check").count(),1,`${route}: missing new form`);
          await form.locator(`input[name=q1][value="${newAnswers[slug]}"]`).check();
          await form.locator('input[name=q2][value="0"]').check();
          await form.locator('[name=q3]').selectOption("1");
          await form.locator('[name=q4]').selectOption("1");
          await page.locator("#check").click();
          assert.ok((await page.locator("#score").innerText()).includes("4/4 correct"),`${route}: correct answer key`);
          await form.locator('button[type="reset"]').click();
          assert.equal((await page.locator("#score").innerText()).trim(),"",`${route}: reset`);
          await form.locator(`input[name=q1][value="${newAnswers[slug]===0?1:0}"]`).check();
          await page.locator("#check").click();
          assert.ok((await page.locator("#feedback1").innerText()).includes("Not yet"),`${route}: incorrect feedback`);
        }else{
          assert.equal(await page.locator("#lesson-check").count(),1,`${route}: missing form`);
          await form.locator('input[name=q1][value="1"]').check();
          await form.locator('input[name=q2][value="1"]').check();
          await form.locator('select[name=match]').selectOption("1");
          await form.locator('select[name=sequence]').selectOption("1");
          await page.locator("#check-answers").click();
          assert.ok((await page.locator("#score").innerText()).includes("4/4 correct"),`${route}: grading failed`);
          await form.locator('button[type="reset"]').click();
          assert.equal((await page.locator("#score").innerText()).trim(),"",`${route}: reset failed`);
          await form.locator('input[name=q1][value="0"]').check();
          await page.locator("#check-answers").click();
          assert.ok((await form.locator('[data-feedback=q1]').innerText()).includes("Review"),`${route}: wrong feedback failed`);
        }
        // Keyboard reachability: checking answers must move by Tab to the reset control.
        const checkButton=form.locator("button").first();
        await checkButton.focus();
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")), "reset", `${route}: keyboard cannot reach reset control from answer checker`);
        checked++;
      }
      const cp=`lessons/curriculum/${course}/unit-1-evidence-check/`;
      const response=await page.goto(new URL(cp,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(response?.ok(),`${cp}: checkpoint missing`);
      assert.equal(await page.locator("form.etp-new-check [data-answer]").count(),7,`${cp}: checkpoint form`);
      assert.equal(await page.locator("main h1").count(),1,`${cp}: expected one main heading`);
      const checkpointUnnamed=await page.locator("main input:not([type=hidden]), main select, main textarea").evaluateAll(nodes=>nodes.filter(node=>!((node.getAttribute("aria-label")||"").trim() || (node.getAttribute("aria-labelledby")||"").trim() || [...node.labels||[]].some(label=>label.textContent.trim().length>0))).map(node=>node.outerHTML.slice(0,160)));
      assert.deepEqual(checkpointUnnamed,[],`${cp}: form field(s) without a visible or programmatic label`);
      const checkpointForm=page.locator("form.etp-new-check");
      for(const item of await checkpointForm.locator("[data-answer]").all()){
        const answer=await item.getAttribute("data-answer");
        if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
        else await item.locator(`input[type="radio"][value="${answer}"]`).check();
      }
      await checkpointForm.locator('button[type="submit"]').click();
      assert.ok((await checkpointForm.locator(".etp-result").innerText()).includes("7 of 7 correct"), `${cp}: checkpoint answer key`);
      await checkpointForm.locator('button[type="reset"]').click();
      assert.equal((await checkpointForm.locator(".etp-result").innerText()).trim(),"", `${cp}: checkpoint reset`);
      // Verify an incorrect yet complete submission returns a reduced score and review feedback.
      const checkpointItems=checkpointForm.locator("[data-answer]");
      for(const item of await checkpointItems.all()){
        const answer=await item.getAttribute("data-answer");
        if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
        else await item.locator(`input[type="radio"][value="${answer}"]`).check();
      }
      const firstItem=checkpointItems.first();
      const correctFirst=await firstItem.getAttribute("data-answer");
      const incorrectFirst=firstItem.locator('input[type="radio"]');
      const candidateValues=await incorrectFirst.evaluateAll(nodes=>nodes.map(n=>n.value));
      const wrongValue=candidateValues.find(value=>value!==correctFirst);
      assert.ok(wrongValue!==undefined, `${cp}: no wrong-answer option for regression test`);
      await firstItem.locator(`input[type="radio"][value="${wrongValue}"]`).check();
      await checkpointForm.locator('button[type="submit"]').click();
      assert.ok((await checkpointForm.locator(".etp-result").innerText()).includes("6 of 7 correct"), `${cp}: incorrect checkpoint score not calculated`);
      assert.ok((await firstItem.locator(".etp-feedback").innerText()).includes("Review:"), `${cp}: incorrect checkpoint feedback not shown`);
      await checkpointForm.locator('button[type="reset"]').click();
      assert.equal((await checkpointForm.locator(".etp-result").innerText()).trim(),"", `${cp}: incorrect attempt reset`);
    }
    await page.close();
  }
  console.log(`PASS ${checked} lesson-viewports and 8 checkpoint correct/incorrect scoring and reset checks; scoring, wrong-answer feedback and resets in Chromium.`);
  console.log("Limits: does not certify historical source authenticity, content depth, assistive tech, mobile Safari or commercial readiness.");
}finally{await browser.close();}
