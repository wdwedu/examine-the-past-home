import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";
const base = new URL(process.env.ETP_TEST_URL || "http://127.0.0.1:8765/");
const engine = process.env.ETP_BROWSER === "webkit" ? webkit : chromium;
const slugs = {
  "native-american-history": ["nimiipuu-diplomacy-and-lewis-and-clark", "fort-stanwix-1768-and-contested-boundaries", "cherokee-petitions-and-removal-resistance"],
  "latin-american-history": ["tenochtitlan-and-indigenous-accounts-of-conquest", "florentine-codex-and-mexica-perspectives", "micaela-bastidas-and-andean-resistance"],
  "asian-american-history": ["chinese-exclusion-and-family-records", "immigration-laws-and-community-response", "wong-kim-ark-and-birthright-citizenship", "yick-wo-equal-protection-1886"],
  "indian-american-history": ["bhagat-singh-thind-and-citizenship", "luce-celler-act-1946-citizenship-and-limits", "jj-singh-india-league-citizenship-campaign"],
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
      if(await page.locator("form.etp-new-check").count()){
        const legacy=page.locator("form.etp-new-check");
        const questions=legacy.locator("[data-answer]");
        assert.equal(await questions.count(),7,`${route}: expected seven legacy questions`);
        async function fillLegacy(){
          for(const q of await questions.all()){
            const a=await q.getAttribute("data-answer");
            if(await q.locator("select").count()) await q.locator("select").selectOption(a);
            else await q.locator(`input[type=radio][value="${a}"]`).check();
          }
        }
        await fillLegacy();
        await legacy.locator('button[type=submit]').click();
        assert.ok((await legacy.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${route}: 7/7 legacy score`);
        await legacy.locator('button[type=reset]').click();
        assert.equal((await legacy.locator(".etp-result").innerText()).trim(),"",`${route}: legacy reset`);
        await fillLegacy();
        const first=questions.first(),right=await first.getAttribute("data-answer");
        const opts=await first.locator("input[type=radio]").evaluateAll(nodes=>nodes.map(n=>n.value));
        const wrong=opts.find(x=>x!==right);
        assert.ok(wrong!==undefined,`${route}: no wrong option`);
        await first.locator(`input[type=radio][value="${wrong}"]`).check();
        await legacy.locator('button[type=submit]').click();
        assert.ok((await legacy.locator(".etp-result").innerText()).includes("6 of 7 correct"),`${route}: legacy wrong scoring`);
        assert.ok((await first.locator(".etp-feedback").innerText()).includes("Review"),`${route}: legacy missing review feedback`);
        await legacy.locator('button[type=reset]').click();
        assert.equal((await legacy.locator(".etp-result").innerText()).trim(),"",`${route}: legacy second reset`);
        await legacy.locator('button[type=submit]').focus();
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${route}: legacy keyboard reset`);
      }else{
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
        }
      count++;
      }
      // Formative checkpoint on each course map (7 machine-checked questions and writing)
      const cpRoute=`lessons/curriculum/${course}/unit-3-evidence-check/`;
      const cpMap=await page.goto(new URL(`lessons/curriculum/${course}/`,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(ok(cpMap),`${course}: checkpoint course map unavailable`);
      const unit3Map=(await page.content()).split(/<summary>3\./)[1]?.split("</details>")[0]||"";
      assert.ok(unit3Map.includes('href="unit-3-evidence-check/"'),`${course}: Unit 3 checkpoint not linked`);
      const cp=await page.goto(new URL(cpRoute,base).href,{waitUntil:"domcontentloaded"});
      assert.ok(ok(cp),`${cpRoute}: route inaccessible ${cp?.status()}`);
      assert.equal(await page.locator("main h1").count(),1,`${cpRoute}: H1`);
      assert.equal(await page.locator("#unit-writing").count(),1,`${cpRoute}: writing task missing`);
      assert.ok(await page.locator("#research a[href^='https://']").count()>=2,`${cpRoute}: source references missing`);
      const unlabeled=await page.locator("main input:not([type=hidden]),main select,main textarea").evaluateAll(nodes=>nodes.filter(el=>!((el.getAttribute("aria-label")||"").trim()||(el.getAttribute("aria-labelledby")||"").trim()||[...el.labels||[]].some(label=>label.textContent.trim().length>0))).map(el=>el.outerHTML.slice(0,150)));
      assert.deepEqual(unlabeled,[],`${cpRoute}: unlabeled input`);
      const form=page.locator("form.etp-new-check"),qs=form.locator("[data-answer]");
      assert.equal(await qs.count(),7,`${cpRoute}: expected 7 graded questions`);
      async function completeCheckpoint(){
        for(const item of await qs.all()){
          const answer=await item.getAttribute("data-answer");
          if(await item.locator("select").count()) await item.locator("select").selectOption(answer);
          else await item.locator(`input[type="radio"][value="${answer}"]`).check();
        }
      }
      await completeCheckpoint();
      await form.locator('button[type=submit]').click();
      assert.ok((await form.locator(".etp-result").innerText()).includes("7 of 7 correct"),`${cpRoute}: 7/7 score`);
      await form.locator('button[type=reset]').click();
      assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${cpRoute}: reset after correct score`);
      await completeCheckpoint();
      const first=qs.first(),correct=await first.getAttribute("data-answer");
      const options=await first.locator('input[type=radio]').evaluateAll(nodes=>nodes.map(el=>el.value));
      const incorrect=options.find(v=>v!==correct);
      assert.ok(incorrect!==undefined,`${cpRoute}: missing incorrect choice`);
      await first.locator(`input[type="radio"][value="${incorrect}"]`).check();
      await form.locator('button[type=submit]').click();
      assert.ok((await form.locator(".etp-result").innerText()).includes("6 of 7 correct"),`${cpRoute}: 6/7 wrong-answer score`);
      assert.ok((await first.locator(".etp-feedback").innerText()).includes("Review"),`${cpRoute}: review feedback missing`);
      await form.locator('button[type=reset]').click();
      assert.equal((await form.locator(".etp-result").innerText()).trim(),"",`${cpRoute}: reset after wrong answer`);
      await form.locator('button[type=submit]').focus();
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"reset",`${cpRoute}: keyboard focus`);
      count++;
    }
    await page.close();
  }
  console.log(`PASS ${count} ${engine.name()} Full Unit 3 lesson/checkpoint viewports: links, sections, sources, labels, correct/incorrect scores, feedback, reset and keyboard`);
  console.log("Limitations: WebKit emulation does not certify VoiceOver, mobile Safari hardware, historical scholarship or reuse rights.");
} finally {await browser.close();}
