(() => {
  const main = document.querySelector('main');
  if (!main) return;

  const paper = 'etp-source-paper';
  const referenceTitle = /^(?:historical (?:references|records|sources)|constitutional records|sources (?:and credits|informing the assessment)|evidence for this investigation)\b/i;
  const sourceSections = '#sources, #evidence, #references, #sources-and-credits';

  function styleSources() {
    // These selectors describe existing source material in the lesson and assessment renderers.
    const sourceCards = main.querySelectorAll([
      '[data-etp-source]',
      '.source-grid > .source-tile',
      '#evidence .civic-source',
      '#history-source-focus',
      '#ua-packet > ol > li',
      '.source-packet .archive-source-links',
      '#investigate .lesson-columns > article',
      '#source > figure.primary-source > figcaption',
      '#closure ul[aria-label="Sources for the exit ticket"]',
    ].join(','));
    for (const card of sourceCards) card.classList.add(paper);

    for (const note of main.querySelectorAll('#reading-two > aside.mk-note')) {
      const title = note.querySelector(':scope > h4')?.textContent.trim();
      if (title && title !== 'What another source could establish') note.classList.add(paper);
    }

    for (const card of main.querySelectorAll('#discover article.g5-card')) {
      const title = card.querySelector(':scope > h3')?.textContent.trim();
      if (/^Source\s+[A-Z0-9]+\s*[·:—–]/i.test(title || '')) card.classList.add(paper);
    }

    for (const heading of main.querySelectorAll('#investigate .lesson-activity > h3, .g5-history-case > h4')) {
      if (heading.textContent.trim().startsWith('Source-study extension')) {
        heading.parentElement.classList.add(paper);
      }
      if (heading.textContent.trim() === 'Read the sources' && heading.nextElementSibling?.matches('ul, ol')) {
        heading.nextElementSibling.classList.add(paper);
      }
    }

    for (const section of main.querySelectorAll(sourceSections)) {
      for (const list of section.querySelectorAll(':scope > ul, :scope > ol')) {
        if (list.querySelector('a') || list.matches('.references')) list.classList.add(paper);
      }
    }

    for (const disclosure of main.querySelectorAll('details')) {
      const summary = disclosure.querySelector(':scope > summary');
      if (!summary || !referenceTitle.test(summary.textContent.trim())) continue;

      // The Hero Lessons already have a dedicated source note inside their disclosure.
      const heroNote = disclosure.querySelector(':scope > aside.mk-note');
      if (heroNote) {
        heroNote.classList.add(paper);
        continue;
      }

      const entries = [...disclosure.children].filter(entry => entry !== summary);
      if (entries.length === 1 && entries[0].matches('div, ul, ol')) {
        entries[0].classList.add(paper);
      } else if (entries.some(entry => entry.querySelector('a'))) {
        disclosure.classList.add(paper);
      }
    }
  }

  styleSources();
  // Numbered lessons and unit assessments can populate or replace content after loading.
  new MutationObserver(records => {
    if (records.some(record => [...record.addedNodes].some(node => node.nodeType === Node.ELEMENT_NODE))) {
      styleSources();
    }
  }).observe(main, { childList: true, subtree: true });
})();
