import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const browserType = process.env.ETP_BROWSER === "webkit" ? webkit : chromium;
const lessons = {
 "native-american-history":["cherokee-removal-treaty-and-protest","horse-creek-treaty-1851-plains-nations","fort-laramie-1868-black-hills-treaty-claims"],
 "latin-american-history":["potosi-silver-and-the-colonial-mita","casta-paintings-colonial-mexico-family-race","sor-juana-colonial-mexico-womens-learning"],
 "asian-american-history":["korean-american-churches-and-community-life-in-hawaii","little-tokyo-religion-business-community","japanese-language-schools-hawaii-tokushige-1927"],
 "indian-american-history":["stockton-gurdwara-and-early-community-organizing","bengali-harlem-seamen-and-family-networks","1965-immigration-law-indian-families-community-growth"]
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
    if(await page.locator("form.etp-new-check").count()){
      const form=page.locator("form.etp-new-check"),questions=form.locator("[data-answer]");
      assert.equal(await questions.count(),7,`${route}: 7 legacy items`);
      async function complete(){
        for(const item of await questions.all()){
          const a=await item.getAttribute("data-answer");
          if(await item.locator("select").count()) await item.locator("select").selectOption(a);
          else await item.locator(`input[type=radio][value="${a}"]`).check();
        }
      }
      await complete();
      await form.locator('button[type=submit]').click();
      assert.ok((await form.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${route}: legacy correct scoring`);
      await form.locator('button[type=reset]').click();
      assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${route}: legacy reset`);
      await complete();
      const first=questions.first(),correct=await first.getAttribute("data-answer");
      const opts=await first.locator("input[type=radio]").evaluateAll(els=>els.map(e=>e.value)),wrong=opts.find(v=>v!==correct);
      assert.ok(wrong!==undefined,`${route}: missing wrong option`);
      await first.locator(`input[type=radio][value="${wrong}"]`).check();
      await form.locator('button[type=submit]').click();
      assert.ok((await form.locator(".etp-result").innerText()).includes("6 of 7 correct"),`${route}: legacy wrong scoring`);
      assert.ok((await first.locator(".etp-feedback").innerText()).includes("Review"),`${route}: legacy incorrect feedback`);
      await form.locator('button[type=reset]').click();
      assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${route}: legacy second reset`);
      await form.locator('button[type=submit]').focus();
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: legacy keyboard`);
    }else{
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
      }
    count++;
   }
   // One formative checkpoint per course, linked from the Unit 4 outline.
   const courseURL=`lessons/curriculum/${course}/`,map=await page.goto(new URL(courseURL,base).href,{waitUntil:"domcontentloaded"});
   assert.ok(ok(map),`${course}: map unavailable for Unit 4 checkpoint`);
   const unit=(await page.content()).split(/<summary>4\./)[1]?.split("</details>")[0]||"";
   assert.ok(unit.includes('href="unit-4-evidence-check/"'),`${course}: checkpoint missing from Unit 4 outline`);
   const route=courseURL+"unit-4-evidence-check/";
   const response=await page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
   assert.ok(ok(response),`${route}: checkpoint HTTP ${response?.status()}`);
   assert.equal(await page.locator("main h1").count(),1,`${route}: heading`);
   assert.equal(await page.locator("#unit-writing").count(),1,`${route}: missing writing assignment`);
   assert.ok(await page.locator("#research a[href^='https://']").count()>=2,`${route}: missing named source references`);
   const unlabeled=await page.locator("main input:not([type=hidden]),main select,main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim()||(el.getAttribute("aria-labelledby")||"").trim()||[...el.labels||[]].some(v=>v.textContent.trim()))).map(el=>el.outerHTML.slice(0,140)));
   assert.deepEqual(unlabeled,[],`${route}: unlabeled inputs`);
   const form=page.locator("form.etp-new-check"),questions=form.locator("[data-answer]");
   assert.equal(await questions.count(),7,`${route}: seven item check`);
   async function fill(){
     for(const item of await questions.all()){
       const answer=await item.getAttribute("data-answer");
       if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
       else await item.locator(`input[type=radio][value="${answer}"]`).check();
     }
   }
   await fill();
   await form.locator('button[type=submit]').click();
   assert.ok((await form.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${route}: 7/7 scoring`);
   await form.locator('button[type=reset]').click();
   assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${route}: reset`);
   await fill();
   const first=questions.first(),correct=await first.getAttribute("data-answer");
   const opts=await first.locator('input[type=radio]').evaluateAll(els=>els.map(v=>v.value));
   const wrong=opts.find(v=>v!==correct);
   assert.ok(wrong!==undefined,`${route}: wrong option missing`);
   await first.locator(`input[type=radio][value="${wrong}"]`).check();
   await form.locator('button[type=submit]').click();
   assert.ok((await form.locator(".etp-result").innerText()).includes("6 of 7 correct"),`${route}: incorrect scoring`);
   assert.ok((await first.locator(".etp-feedback").innerText()).includes("Review"),`${route}: feedback`);
   await form.locator('button[type=reset]').click();
   assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${route}: second reset`);
   await form.locator('button[type=submit]').focus();
   await page.keyboard.press("Tab");
   assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: keyboard reset`);
   count++;
  }
  await page.close();
 }
 console.log(`PASS ${count} ${browserType.name()} Unit 4 lesson/checkpoint viewports; course map links, sections, citations, form labels, scores, feedback, reset and keyboard`);
} finally {await browser.close();}
