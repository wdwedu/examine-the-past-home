// Final release gate: representative visual, keyboard and automated accessibility sampling.
// Each semester contributes its landing page + one lesson from each unit.
// The existing 45-test suite independently covers all 32 lessons and unit links.
import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const base=process.env.ETP_TEST_BASE||'https://examinethepast.com';
const samples={
 'african-history':['the-kingdom-of-kush-and-the-nile-valley','the-ghana-empire-and-west-african-trade','african-intellectual-traditions-and-timbuktu','independence-and-decolonization'],
 'african-american-history':['the-transatlantic-slave-trade','free-and-enslaved-black-americans-in-the-early-republic','the-great-migration','african-american-political-leadership']
};
for(const [course,slugs] of Object.entries(samples)){
 for(const slug of ['',...slugs]){
  for(const width of [390,1280]){
   test(`Release visual and accessibility: ${course}/${slug||'landing'} at ${width}px`,async({browser})=>{
    const context=await browser.newContext({viewport:{width,height:900}});
    const page=await context.newPage();
    await page.goto(`${base}/lessons/curriculum/${course}/${slug?slug+'/':''}`,{waitUntil:'domcontentloaded'});
    await expect(page.locator('main')).toBeVisible();
    const backControl=page.locator('.etp-page-back');
    await expect(backControl).toHaveAttribute('aria-label',/^Back\\b/,{timeout:12000});
    const headings=page.locator('main h1');
    await expect(headings.first()).toBeVisible();
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    expect(overflow,'Horizontal overflow').toBeLessThanOrEqual(6);
    // Ensure the banner title is not hidden under the gradient or clipped.
    const headingRect=await headings.first().boundingBox();
    expect(headingRect?.width).toBeGreaterThan(100);
    expect(headingRect?.height).toBeGreaterThan(20);
    if(slug){
     const hero=page.locator('.g5-hero.etp-illustrated-lesson');
     await expect(hero).toHaveCount(1);
     await expect(hero.locator('h1')).toBeVisible();
     const input=page.locator('#lesson-check input[type="radio"]').first();
     await input.focus();
     await expect(input).toBeFocused();
     await page.locator('#lesson-check button[type="submit"]').focus();
     await expect(page.locator('#lesson-check button[type="submit"]')).toBeFocused();
    } else {
     const units=page.locator('details.etp-illustrated-unit');
     await expect(units).toHaveCount(4);
     await units.first().locator(':scope > summary').focus();
     await expect(units.first().locator(':scope > summary')).toBeFocused();
     await page.keyboard.press('Enter');
     await expect(units.first()).toHaveAttribute('open','');
    }
    const report=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    const failures=report.violations.filter(x=>['critical','serious'].includes(x.impact));
    expect(failures.map(v=>({id:v.id,impact:v.impact,help:v.help,targets:v.nodes.slice(0,3).map(n=>n.target)})),
      'No serious/critical automated WCAG violations').toEqual([]);
    await context.close();
   });
  }
 }
}
