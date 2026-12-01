(() => {
  const toolbar = document.querySelector('.elective-lesson .g5-toolbar');
  if (!toolbar) return;

  const root = document.documentElement;
  const panels = [...document.querySelectorAll('main .g5-panel')];
  const sectionLinks = [...toolbar.querySelectorAll('.g5-jumps a')];
  const progress = toolbar.querySelector('[role="progressbar"]');
  const percent = document.getElementById('reading-percent');

  function updateProgress() {
    const maxScroll = Math.max(1, root.scrollHeight - innerHeight);
    const value = Math.round(Math.min(1, Math.max(0, scrollY / maxScroll)) * 100);
    progress.setAttribute('aria-valuenow', value);
    progress.firstElementChild.style.width = value + '%';
    percent.textContent = value + '%';

    const threshold = toolbar.getBoundingClientRect().bottom + 24;
    const current = panels.findLast(panel => panel.getBoundingClientRect().top <= threshold) || panels[0];
    for (const link of sectionLinks) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    }
  }

  function measureToolbar() {
    const header = document.getElementById('etpSiteHeader');
    const top = header?.getBoundingClientRect().height || 65;
    root.style.setProperty('--g5-top', top + 'px');
    root.style.setProperty('--elective-anchor', top + toolbar.offsetHeight + 16 + 'px');
    updateProgress();
  }

  addEventListener('scroll', updateProgress, {passive:true});
  addEventListener('resize', measureToolbar);
  const resize = new ResizeObserver(measureToolbar);
  resize.observe(toolbar);
  const header = document.getElementById('etpSiteHeader');
  if (header) resize.observe(header);
  measureToolbar();

  const duration = document.getElementById('lesson-duration');
  const clock = document.getElementById('lesson-clock');
  const start = document.getElementById('lesson-start');
  const reset = document.getElementById('lesson-reset');
  const status = document.getElementById('lesson-timer-status');
  let remaining = Number(duration.value) * 1000;
  let deadline = 0;
  let interval = null;

  function paintClock() {
    const seconds = Math.ceil(remaining / 1000);
    const pad = part => String(part).padStart(2, '0');
    clock.textContent = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
    start.textContent = interval !== null ? 'Pause' : 'Start';
  }

  function stop(message) {
    clearInterval(interval);
    interval = null;
    status.textContent = message;
    paintClock();
  }

  function tick() {
    remaining = Math.max(0, deadline - performance.now());
    if (remaining === 0) stop('Timer finished.');
    else paintClock();
  }

  function resetTimer() {
    remaining = Number(duration.value) * 1000;
    stop('Timer ready.');
  }

  start.addEventListener('click', () => {
    if (interval !== null) {
      remaining = Math.max(0, deadline - performance.now());
      stop('Timer paused.');
      return;
    }
    if (!remaining) remaining = Number(duration.value) * 1000;
    deadline = performance.now() + remaining;
    interval = setInterval(tick, 150);
    status.textContent = 'Timer running.';
    paintClock();
  });
  reset.addEventListener('click', resetTimer);
  duration.addEventListener('change', resetTimer);

  const check = document.getElementById('lesson-check');
  const result = document.getElementById('check-result');
  const questions = [...check.querySelectorAll('fieldset[data-answer]')];
  check.addEventListener('submit', event => {
    event.preventDefault();
    let correct = 0;
    for (const question of questions) {
      const selected = question.querySelector('input:checked');
      const right = selected?.value === question.dataset.answer;
      if (right) correct += 1;
      question.querySelector('.check-feedback').textContent =
        (right ? 'Correct. ' : 'Review this idea. ') + question.dataset.feedback;
    }
    result.textContent = correct + ' of ' + questions.length + ' correct.';
  });
  check.addEventListener('reset', () => {
    for (const question of questions) question.querySelector('.check-feedback').textContent = '';
    result.textContent = '';
  });
})();
