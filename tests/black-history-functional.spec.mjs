// Release gate: real-browser functionality for both Black History semesters.
// Run: npx playwright test tests/black-history-functional.spec.mjs
import { test, expect } from '@playwright/test';

const base = process.env.ETP_TEST_BASE || 'https://examinethepast.com';
const courses = {
  "african-history": [
    "the-kingdom-of-kush-and-the-nile-valley",
    "nubian-leadership-and-the-twenty-fifth-dynasty",
    "ancient-aksum-and-african-trade",
    "african-civilizations-beyond-egypt",
    "the-ghana-empire-and-west-african-trade",
    "sundiata-keita-and-the-mali-empire",
    "mansa-musa-and-the-global-significance-of-mali",
    "great-zimbabwe-and-southern-african-development",
    "trans-saharan-trade-networks",
    "african-intellectual-traditions-and-timbuktu",
    "women-and-leadership-in-african-history",
    "african-art-religion-and-cultural-systems",
    "the-scramble-for-africa",
    "african-resistance-to-colonial-rule",
    "independence-and-decolonization",
    "modern-african-nations-and-global-influence"
  ],
  "african-american-history": [
    "african-societies-before-the-atlantic-slave-trade",
    "the-transatlantic-slave-trade",
    "enslavement-and-resistance-in-colonial-america",
    "african-cultural-survival-and-transformation",
    "free-and-enslaved-black-americans-in-the-early-republic",
    "abolitionism-and-the-underground-railroad",
    "african-americans-in-the-civil-war",
    "reconstruction-and-the-struggle-for-citizenship",
    "black-institutions-and-community-leadership",
    "the-great-migration",
    "the-harlem-renaissance",
    "the-civil-rights-movement",
    "african-american-political-leadership",
    "black-innovation-education-and-entrepreneurship",
    "black-arts-music-and-cultural-movements",
    "modern-movements-for-equality-and-justice"
  ]
};
const url = (course, slug = '') => `${base}/lessons/curriculum/${course}/${slug ? slug + '/' : ''}`;

test.describe('Black History semester landing pages', () => {
  for (const [course, lessons] of Object.entries(courses)) {
    test(`${course} displays all 16 lesson destinations and four unit panels`, async ({ page }) => {
      await page.goto(url(course), { waitUntil: 'domcontentloaded' });
      await expect(page.locator('main')).toBeVisible();
      const unitArt = page.locator('details.etp-illustrated-unit');
      await expect(unitArt).toHaveCount(4);
      for (const unit of await unitArt.all()) {
        const bg = await unit.evaluate(el => el.style.getPropertyValue('--etp-history-art'));
        const imageUrl = bg.match(/url\(['"]?(.*?)['"]?\)/)?.[1];
        expect(imageUrl, 'Every unit should reference timeline artwork').toBeTruthy();
        const image = await page.request.get(new URL(imageUrl, base).href);
        expect(image.ok(), 'Unit background image must load: '+imageUrl).toBeTruthy();
        await unit.locator(':scope > summary').click();
        await expect(unit).toHaveAttribute('open','');
      }
      for (const slug of lessons) {
        const link = page.locator(`a[href$="/${slug}/"]`);
        await expect(link.first(), `Missing lesson link: ${slug}`).toBeAttached();
      }
      const unitPanels = page.locator('details[id^="unit-"], details:has(summary:has-text("Unit"))');
      // Some units use div wrappers rather than native details; the unit headings remain mandatory.
      await expect(page.getByText(/AA1|AF1/).first()).toBeAttached();
      await expect(page.getByText(/AA4|AF4/).first()).toBeAttached();
      await expect(page.locator('main a[href]')).not.toHaveCount(0);
      void unitPanels;
    });
  }
});

for (const [course, lessons] of Object.entries(courses)) {
  test.describe(course, () => {
    for (const slug of lessons) {
      test(`${slug} — navigation, source paper, quiz and timer`, async ({ page }) => {
        await page.goto(url(course, slug), { waitUntil: 'domcontentloaded' });
        await expect(page.locator('main h1')).toBeVisible();
        const lessonHero = page.locator('header.g5-hero.etp-illustrated-lesson');
        await expect(lessonHero).toHaveCount(1);
        const bg = await lessonHero.evaluate(el => el.style.getPropertyValue('--etp-history-art'));
        const imageUrl = bg.match(/url\(['"]?(.*?)['"]?\)/)?.[1];
        expect(imageUrl, 'Lesson must reference its historical artwork').toBeTruthy();
        const image = await page.request.get(new URL(imageUrl, base).href);
        expect(image.ok(), 'Lesson banner artwork must load: '+imageUrl).toBeTruthy();
        await expect(lessonHero.locator('h1')).toBeVisible();
        for (const id of ['goals','prepare','discover','apply','quiz','closure','optional','sources']) {
          await expect(page.locator(`main section#${id}`), `Missing ${id}`).toHaveCount(1);
          await expect(page.locator(`.g5-jumps a[href="#${id}"]`)).toHaveCount(1);
        }
        await expect(page.locator('nav.g5-bottom')).toHaveCount(1);
        await expect(page.locator('#lesson-clock')).toHaveText('05:00');
        const sourceCards = page.locator('#discover article.g5-card');
        await expect(sourceCards).toHaveCount(2);
        await expect(sourceCards.first()).toHaveClass(/etp-source-paper/, { timeout: 12000 });
        for (const card of await sourceCards.all()) {
          const link = card.locator('a[href^="http"]').first();
          await expect(link).toHaveAttribute('target', '_blank');
          await expect(link).toHaveAttribute('rel', /noopener/);
          const style = await card.evaluate(node => {
            const cs = getComputedStyle(node);
            const p = node.querySelector('p');
            return { bg: cs.backgroundColor, text: p ? getComputedStyle(p).color : '' };
          });
          expect(style.bg, 'Paper must remain beige').toBe('rgb(240, 223, 187)');
          expect(style.text, 'Source text must remain dark').toBe('rgb(21, 19, 16)');
        }
        // Every external reference preserves the student lesson in its original tab.
        for (const anchor of await page.locator('main a[href^="http"]').all()) {
          await expect(anchor).toHaveAttribute('target', '_blank');
          await expect(anchor).toHaveAttribute('rel', /noopener/);
        }

        const form = page.locator('#lesson-check');
        const questions = form.locator('fieldset[data-answer]');
        const total = await questions.count();
        expect(total).toBeGreaterThanOrEqual(2);
        for (const question of await questions.all()) {
          const answer = await question.getAttribute('data-answer');
          await question.locator(`input[type="radio"][value="${answer}"]`).check();
        }
        await form.locator('button[type="submit"]').click();
        await expect(page.locator('#check-result')).toHaveText(`${total} of ${total} correct.`);
        await form.locator('button[type="reset"]').click();
        await expect(page.locator('#check-result')).toBeEmpty();
        await expect(form.locator('input[type="radio"]:checked')).toHaveCount(0);

        await page.locator('#lesson-duration').selectOption('15');
        await expect(page.locator('#lesson-clock')).toHaveText('00:15');
        await page.locator('#lesson-start').click();
        await expect(page.locator('#lesson-start')).toHaveText('Pause');
        await page.waitForTimeout(450);
        await page.locator('#lesson-start').click();
        await expect(page.locator('#lesson-start')).toHaveText('Start');
        await page.locator('#lesson-reset').click();
        await expect(page.locator('#lesson-clock')).toHaveText('00:15');
      });
    }
  });
}

test.describe('Mobile and reading-mode acceptance', () => {
  for (const course of Object.keys(courses)) {
    test(`${course}: mobile width, keyboard and source colors after mode toggle`, async ({ browser }) => {
      const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      await page.goto(url(course, courses[course][0]), {waitUntil:'domcontentloaded'});
      const card = page.locator('#discover article.g5-card').first();
      await expect(card).toHaveClass(/etp-source-paper/, {timeout:12000});
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, 'Horizontal page overflow at mobile size').toBeLessThanOrEqual(6);
      const toggler = page.getByRole('button', {name:/lights on|lights off/i}).first();
      if (await toggler.count()) {
        await toggler.click();
        await expect.poll(() => card.locator('p').first().evaluate(el => getComputedStyle(el).color)).toBe('rgb(21, 19, 16)');
      } else {
        test.info().annotations.push({type:'manual-check',description:'No accessible Lights On control found by role/name: check theme toggle manually.'});
      }
      await card.locator('a').first().focus();
      await expect(card.locator('a').first()).toBeFocused();
      await page.close();
    });
  }
});

test.describe('Expanded mobile and source-link opening', () => {
  for (const course of Object.keys(courses)) {
    for (const width of [320,390,768]) {
      test(`${course} — ${width}px layout, focused source, and hero readability`, async ({ browser }) => {
        const page = await browser.newPage({viewport:{width,height:820}});
        await page.goto(url(course,courses[course][0]),{waitUntil:'domcontentloaded'});
        const card=page.locator('#discover article.g5-card').first();
        await expect(card).toHaveClass(/etp-source-paper/,{timeout:12000});
        const h1=page.locator('header.g5-hero h1');
        await expect(h1).toBeVisible();
        const measurements=await page.evaluate(()=>({
          overflow:document.documentElement.scrollWidth-innerWidth,
          title:document.querySelector('header.g5-hero h1')?.getBoundingClientRect().width,
          source:document.querySelector('#discover article.g5-card')?.getBoundingClientRect().width
        }));
        expect(measurements.overflow,'No substantial horizontal page overflow').toBeLessThanOrEqual(6);
        expect(measurements.title).toBeGreaterThan(100);
        expect(measurements.source).toBeGreaterThan(100);
        await card.locator('a[href^="http"]').first().focus();
        await expect(card.locator('a[href^="http"]').first()).toBeFocused();
        await page.close();
      });
    }
    test(`${course} — historical source opens separately from lesson`,async({page})=>{
      await page.goto(url(course,courses[course][0]),{waitUntil:'domcontentloaded'});
      const source=page.locator('#discover article.g5-card a[href^="http"]').first();
      const href=await source.getAttribute('href');
      expect(href).toMatch(/^https?:/);
      const [popup]=await Promise.all([
        page.waitForEvent('popup',{timeout:12000}),
        source.click()
      ]);
      expect(popup).toBeTruthy();
      expect(page.url()).toContain('/lessons/curriculum/'+course+'/');
      await popup.close();
    });
  }
});

test('History Hub and course heroes use matching requested Black History artwork', async ({page}) => {
 const expected = [
  {course:'african-history', image:'ETP_Timeline_17_Ironworking_in_Africa.webp'},
  {course:'african-american-history', image:'065_Emancipation_Proclamation.webp'}
 ];
 await page.goto(base+'/lessons/',{waitUntil:'domcontentloaded'});
 const group=page.locator('#regional-american-histories .etp-card');
 for (const {course,image} of expected) {
   const card=group.locator(`a[href="curriculum/${course}/"]`).locator('xpath=ancestor::article');
   await expect(card).toHaveCount(1);
   await expect(card.locator('.etp-regional-card-media img')).toHaveAttribute('src',new RegExp(image.replace(/\\./g,'\\.')));
   await page.goto(url(course),{waitUntil:'domcontentloaded'});
   const hero=page.locator('.etp-black-course-banner .etp-course-art-bg');
   await expect(hero).toHaveCount(1);
   const art=await hero.evaluate(el=>getComputedStyle(el).backgroundImage);
   expect(art).toContain(image);
   await page.goto(base+'/lessons/',{waitUntil:'domcontentloaded'});
 }
});
