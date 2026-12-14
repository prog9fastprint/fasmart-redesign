(() => {
  const language = () => new URLSearchParams(location.search).get('lang') || 'id';
  const tags = { en: 'en', id: 'id', zh: 'zh-Hans' };
  const labels = [
    ['.fas-trail a:nth-of-type(1)', 'navHome'],
    ['.fas-trail a:nth-of-type(2)', 'importService'],
    ['.fas-hero h1', 'portfolioTitle'],
    ['.fas-hero p', 'portfolioIntro'],
    ['.fas-link span', 'portfolioBrowse'],
    ['#featured > h2', 'portfolioFeatured'],
    ['.card:nth-of-type(1) .tag', 'portfolioBest'],
    ['.card:nth-of-type(2) .tag', 'portfolioLatest'],
    ['#catalog h2', 'portfolioCatalog'],
    ['.filters button:nth-child(1)', 'portfolioAll'],
    ['.filters button:nth-child(2)', 'portfolioCustom'],
    ['.filters button:nth-child(3)', 'portfolioElectronics'],
    ['.filters button:nth-child(4)', 'portfolioBusiness'],
    ['.filters button:nth-child(5)', 'portfolioLifestyle'],
    ['.filters button:nth-child(6)', 'portfolioAutomotive'],
  ];
  labels.forEach(([selector, key]) => document.querySelectorAll(selector).forEach(el => el.dataset.t = key));

  async function apply(lang) {
    if (!tags[lang]) lang = 'id';
    const response = await fetch(`../../i18n/${lang}.json`);
    const messages = await response.json();
    document.documentElement.lang = tags[lang];
    document.title = `${messages.importPortfolio} | Fasmart`;
    document.querySelectorAll('[data-t]').forEach(el => {
      const value = messages[el.dataset.t];
      if (value) el.textContent = value;
    });
    const trail = document.querySelector('.fas-trail');
    if (trail?.lastChild?.nodeType === Node.TEXT_NODE) trail.lastChild.textContent = messages.importPortfolio;
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === lang));
    });
    document.querySelectorAll('.fas-trail a').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('lang', lang);
      link.href = url.href;
    });
  }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', button.dataset.language);
    history.replaceState(null, '', url);
    apply(button.dataset.language);
  }));
  apply(language());
})();
