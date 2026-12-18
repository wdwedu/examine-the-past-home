import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

/** Source-specific Unit 2 inquiry smoke checks. Browser behavior, not historian/rights certification. */
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const lessons = {
  "native-american-history": ["haudenosaunee-confederacy-and-diplomacy","clan-mothers-and-haudenosaunee-leadership","two-row-wampum-and-diplomatic-memory","haudenosaunee-language-revitalization-and-community-knowledge"],
  "latin-american-history": ["the-great-inka-road-and-andean-communities","inka-khipu-and-recordkeeping","mesoamerican-ballgame-and-archaeological-evidence"],
  "asian-american-history": ["chinese-railroad-workers-and-the-1867-strike","railroad-camp-archaeology-and-worker-memory","chinese-merchants-and-the-butte-boycott"],
  "indian-american-history": ["punjabi-mexican-families-and-early-california","sowan-singh-and-the-1913-arrival-investigations","stockton-gurdwara-and-early-indian-community-life"],
};
const engine=process.env.ETP_BROWSER === "webkit" ? webkit : chromium;
const browser=await engine.launch({headless:true,...(engine===chromium?{args:["--no-sandbox"]}:{})});
const isLoaded=response=>Boolean(response&&(response.ok()||response.status()===304)); // WebKit may report a valid revalidated cached document
let checks=0;
try {
  for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
    const page=await browser.newPage({viewport,reducedMotion:"reduce"});
    for(const [course,slugs] of Object.entries(lessons)){
      for (const slug of slugs){
      const map=await page.goto(new URL(`lessons/curriculum/${course}/`,base).href);
      assert.ok(map && isLoaded(map), `${course}: course outline unavailable; status=${map?.status()??"null"} url=${page.url()} browser=${engine.name()} heading=${(await page.locator("h1").first().textContent().catch(()=>"none"))?.slice(0,80)}`);
      const mapHtml=await page.content();
      const unit2=mapHtml.split(/<summary>2\./)[1]?.split("</details>")[0] || "";
      assert.ok(unit2.includes(`href="${slug}/"`), `${course}: Unit 2 does not link lesson`);
      const route=`lessons/curriculum/${course}/${slug}/`;
      const response=await page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(response && isLoaded(response), `${route}: missing page`);
      for(const section of ["goals","introduction","guided","independent","assessment","closure","extensions","sources"]){
        assert.equal(await page.locator(`#${section}`).count(),1,`${route}: missing ${section}`);
      }
      assert.equal(await page.locator("main h1").count(),1,`${route}: expected one main heading`);
      assert.ok(await page.locator("#sources a[href^='https://']").count()>=2,`${route}: too few named sources`);
      const unnamed=await page.locator("main input:not([type=hidden]), main select, main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim() || (el.getAttribute("aria-labelledby")||"").trim() || [...el.labels||[]].some(x=>x.textContent.trim().length>0))).map(el=>el.outerHTML.slice(0,160)));
      assert.deepEqual(unnamed,[],`${route}: missing form control labels`);
      if(await page.locator("form.etp-new-check").count()){
        const legacy=page.locator("form.etp-new-check");
        const qs=legacy.locator("[data-answer]");
        assert.equal(await qs.count(),7,`${route}: legacy seven-item inquiry`);
        for(const item of await qs.all()){
          const answer=await item.getAttribute("data-answer");
          if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
          else await item.locator(`input[type=radio][value="${answer}"]`).check();
        }
        await legacy.locator('button[type=submit]').click();
        assert.ok((await legacy.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${route}: legacy correct score`);
        await legacy.locator('button[type=reset]').click();
        assert.equal((await legacy.locator(".etp-result").innerText()).trim(),"",`${route}: legacy reset`);
        for(const item of await qs.all()){
          const answer=await item.getAttribute("data-answer");
          if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
          else await item.locator(`input[type=radio][value="${answer}"]`).check();
        }
        const first=qs.first(),right=await first.getAttribute("data-answer");
        const options=await first.locator('input[type=radio]').evaluateAll(nodes=>nodes.map(el=>el.value));
        const wrong=options.find(v=>v!==right);
        assert.ok(wrong!==undefined,`${route}: no incorrect option`);
        await first.locator(`input[type=radio][value="${wrong}"]`).check();
        await legacy.locator('button[type=submit]').click();
        assert.ok((await legacy.locator(".etp-result").innerText()).includes("6 of 7 correct"),`${route}: legacy incorrect score`);
        assert.ok((await first.locator(".etp-feedback").innerText()).includes("Review"),`${route}: legacy feedback missing`);
        await legacy.locator('button[type=reset]').click();
        assert.equal((await legacy.locator(".etp-result").innerText()).trim(),"",`${route}: legacy second reset`);
        await legacy.locator('button[type=submit]').focus();
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: legacy reset keyboard tab`);
      } else {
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
        }
      checks++;
      }
      const cpRoute=`lessons/curriculum/${course}/unit-2-evidence-check/`;
      const cpLink=await page.goto(new URL(`lessons/curriculum/${course}/`,base).href);
      assert.ok(cpLink && isLoaded(cpLink), `${course}: course map inaccessible for Unit 2 checkpoint`);
      const unit2Map=(await page.content()).split(/<summary>2\./)[1]?.split("</details>")[0]||"";
      assert.ok(unit2Map.includes('href="unit-2-evidence-check/"'), `${course}: Unit 2 checkpoint not linked in course outline`);
      const cpResponse=await page.goto(new URL(cpRoute,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(cpResponse && isLoaded(cpResponse), `${cpRoute}: checkpoint route missing`);
      assert.equal(await page.locator("main h1").count(),1, `${cpRoute}: checkpoint page heading`);
      assert.equal(await page.locator("form.etp-new-check [data-answer]").count(),7,`${cpRoute}: expected seven questions`);
      assert.ok(await page.locator("#research a[href^='https://']").count()>=2,`${cpRoute}: insufficient named evidence references`);
      assert.equal(await page.locator("#unit-writing").count(),1,`${cpRoute}: missing writing task`);
      const missingLabels=await page.locator("main input:not([type=hidden]), main select, main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim() || (el.getAttribute("aria-labelledby")||"").trim() || [...el.labels||[]].some(x=>x.textContent.trim().length>0))).map(el=>el.outerHTML.slice(0,170)));
      assert.deepEqual(missingLabels,[],`${cpRoute}: unlabeled input`);
      const cpForm=page.locator("form.etp-new-check"),questions=cpForm.locator("[data-answer]");
      for(const q of await questions.all()){
        const answer=await q.getAttribute("data-answer");
        if(await q.locator("select").count()) await q.locator("select").selectOption(answer);
        else await q.locator(`input[type="radio"][value="${answer}"]`).check();
      }
      await cpForm.locator('button[type="submit"]').click();
      assert.ok((await cpForm.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${cpRoute}: correct checkpoint scoring`);
      await cpForm.locator('button[type="reset"]').click();
      assert.equal((await cpForm.locator(".etp-result").innerText()).trim(),"",`${cpRoute}: score reset`);
      for(const q of await questions.all()){
        const answer=await q.getAttribute("data-answer");
        if(await q.locator("select").count()) await q.locator("select").selectOption(answer);
        else await q.locator(`input[type="radio"][value="${answer}"]`).check();
      }
      const first=questions.first();
      const firstAnswer=await first.getAttribute("data-answer");
      const values=await first.locator('input[type="radio"]').evaluateAll(nodes=>nodes.map(el=>el.value));
      const incorrect=values.find(v=>v!==firstAnswer);
      assert.ok(incorrect!==undefined,`${cpRoute}: no incorrect option available`);
      await first.locator(`input[type="radio"][value="${incorrect}"]`).check();
      await cpForm.locator('button[type="submit"]').click();
      assert.ok((await cpForm.locator(".etp-result").innerText()).includes("6 of 7 correct"),`${cpRoute}: wrong-answer score`);
      assert.ok((await first.locator(".etp-feedback").innerText()).includes("Review"),`${cpRoute}: incorrect feedback missing`);
      await cpForm.locator('button[type="reset"]').click();
      assert.equal((await cpForm.locator(".etp-result").innerText()).trim(),"",`${cpRoute}: reset after incorrect answer`);
      await cpForm.locator('button[type="submit"]').focus();
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${cpRoute}: reset button not keyboard reachable`);
      checks++;
    }
    await page.close();
  }
  console.log(`PASS ${checks} ${engine.name()} Unit 2 lesson and checkpoint viewports; course links, sources, sections, labels, correct/incorrect grading, feedback, reset and tab order.`);
  console.log("Limitations: this does not certify external link uptime, museum image rights, historical interpretations, mobile Safari or assistive technology.");
}finally{await browser.close();}
