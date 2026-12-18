(() => {
  const rows = [...document.querySelectorAll('#export-capabilities .export-route-row')];
  if (!rows.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function updateTimeline() {
    frame = 0;
    const trigger = window.innerHeight * .58;
    const centers = rows.map(row => {
      const rect = row.querySelector('.export-route-icon').getBoundingClientRect();
      return rect.top + rect.height / 2;
    });
    const last = rows[rows.length - 1];
    const atBottom = last.getBoundingClientRect().bottom <= window.innerHeight * .92;
    let active = -1;
    centers.forEach((center, index) => {
      if (center <= trigger) active = index;
    });
    if (atBottom) active = rows.length - 1;

    rows.forEach((row, index) => {
      row.classList.toggle('is-active', index === active);
      row.classList.toggle('is-reached', index < active);
      if (index === rows.length - 1) return;

      let progress = index < active ? 1 : 0;
      if (index === active && !reducedMotion.matches) {
        progress = Math.max(0, Math.min(1, (trigger - centers[index]) / (centers[index + 1] - centers[index])));
      }
      row.style.setProperty('--seg-progress', progress.toFixed(4));
    });
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateTimeline);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  reducedMotion.addEventListener('change', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.querySelector('#export-capabilities'));
  updateTimeline();
})();
