import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const origin=process.env.ETP_TEST_URL||'http://127.0.0.1:8765/';
const courses=[['Native American History','native-american-history'],['Latin American History','latin-american-history'],['Asian American History','asian-american-history'],['Indian American History','indian-american-history']];
const dir='qa-artifacts/history-hub';
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
 for(const vp of [{name:'mobile',width:390,height:844},{name:'desktop',width:1366,height:768}]){
  const page=await browser.newPage({viewport:vp,reducedMotion:'reduce'});
  const errs=[];page.on('pageerror',e=>errs.push(e.message));
  const res=await page.goto(new URL('lessons/',origin).href,{waitUntil:'load'});
  assert.ok(res?.ok(),'History Hub missing');
  assert.equal(await page.locator('article.etp-card').count(),23,'card total');
  const images=page.locator('article.etp-card .etp-card-media img');
  assert.equal(await images.count(),23,'card images');
  const data=await images.evaluateAll(async els=>{
    await Promise.all(els.map(async img=>{img.loading='eager';try{await img.decode()}catch{}}));
    return els.map(im=>({src:im.getAttribute('src'),w:im.naturalWidth,h:im.naturalHeight}));
  });
  for(const im of data)assert.ok(im.w>=100&&im.h>=100,'image broken or too small '+im.src);
  const widths=await page.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);
  assert.ok(widths[0]<=widths[1]+3,'horizontal overflow '+vp.name+': '+widths.join(','));
  assert.equal(await page.locator('#new-history-inquiry-samples').count(),0,'old announcement returned');
  for(const [name,slug] of courses){
    const card=page.locator('#regional-american-histories article.etp-card').filter({has:page.locator('h2',{hasText:name})}).filter({has:page.locator('a[href="curriculum/'+slug+'/"]')});
    assert.equal(await card.count(),1,'missing active card '+name);
    const detail=card.locator('details');assert.equal(await detail.count(),1,'no unit dropdown '+name);
    await detail.locator('summary').click();
    assert.equal(await detail.locator('li').count(),8,'missing unit titles '+name);
    assert.ok(await detail.evaluate(e=>e.open),'dropdown failed to open '+name);
    await detail.locator('summary').click();
    assert.ok(!await detail.evaluate(e=>e.open),'dropdown failed to close '+name);
    const target=await page.request.get(new URL('lessons/curriculum/'+slug+'/',origin).href);
    assert.ok(target.ok(),'course target failed '+name+': '+target.status());
  }
  const layers=await page.locator('#regional-american-histories article.etp-card').first().evaluate(el=>[getComputedStyle(el.querySelector('.etp-card-media')).zIndex,getComputedStyle(el.querySelector('.etp-card-content')).zIndex]);
  assert.ok(Number(layers[1])>Number(layers[0]),'image overlays text');
  assert.equal(errs.length,0,'page script errors: '+errs.join(';'));
  await page.locator('#regional-american-histories').screenshot({path:dir+'/regional-'+vp.name+'.png',animations:'disabled'});
  await page.locator('#traditional-electives').screenshot({path:dir+'/electives-'+vp.name+'.png',animations:'disabled'});
  // Course artwork check: overview heroes must render and lesson-unit dropdowns stay gradient-only.
  const heroSlugs=['native-american-history','indigenous-histories-of-the-americas','asian-history','african-history'];
  for(const slug of heroSlugs){
    const courseRes=await page.goto(new URL('lessons/curriculum/'+slug+'/',origin).href,{waitUntil:'load'});
    assert.ok(courseRes?.ok(),'Course overview HTTP failure '+slug);
    const banner=page.locator('header.etp-course-banner');
    assert.equal(await banner.count(),1,'Course hero missing '+slug);
    if(slug==='african-history'){
      const bg=await page.locator('.etp-course-art-bg').evaluate(el=>getComputedStyle(el).backgroundImage);
      assert.ok(bg.includes('20261214-'+slug+'.webp'),'African hero image failed to apply');
    }else{
      const img=banner.locator('figure.etp-course-hero-art img');
      assert.equal(await img.count(),1,'Course image element missing '+slug);
      await img.evaluate(async e=>{e.loading='eager';await e.decode()});
      assert.ok(await img.evaluate(e=>e.naturalWidth>=500),'Hero image not decoded '+slug);
      const layer=await banner.evaluate(el=>[getComputedStyle(el.querySelector('figure')).zIndex,getComputedStyle(el.querySelector('.etp-course-intro')).zIndex]);
      assert.ok(Number(layer[1])>Number(layer[0]),'Hero image obscures title '+slug);
    }
    const dropdown=page.locator('details.etp-unit').first();
    assert.ok(await dropdown.count(),'No course unit dropdown '+slug);
    const bg=await dropdown.evaluate(el=>getComputedStyle(el).backgroundImage);
    assert.ok(bg.includes('gradient')&&!bg.includes('url('),'Unit dropdown needs gradient only '+slug+': '+bg);
    await dropdown.locator('summary').first().click();
    assert.ok(await dropdown.evaluate(el=>el.open),'Unit summary not expandable '+slug);
    await dropdown.locator('summary').first().click();
    assert.ok(!await dropdown.evaluate(el=>el.open),'Unit summary not collapsible '+slug);
    await banner.screenshot({path:dir+'/hero-'+slug+'-'+vp.name+'.png',animations:'disabled'});
  }
  await page.close();
  console.log('PASS '+vp.name+': 23 decoded card images; four unit dropdowns; four course URLs; no overflow.');
 }
 console.log('PASS all 23 image-backed cards, plus 4 course banners and gradient-only unit panels at two Chromium viewport sizes. Screenshots archived.');
 console.log('Scope limitation: this does not test real iOS Safari or screen readers.');
}finally{await browser.close();}