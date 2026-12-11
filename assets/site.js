(function () {
  const scriptUrl = document.currentScript?.src || window.location.href;
  const dictionaryCache = {};
  let messages = {};
  let languageRequestId = 0;
  const localeTags = { en: 'en', id: 'id', zh: 'zh-Hans' };
  const page = document.body.dataset.page;
  const pageCopy = {
    home: { title: 'pageTitle', description: 'pageDescription' },
    import: { title: 'detailImportTitle', description: 'detailImportDescription' },
    portfolio: { title: 'importPortfolio', description: 'portfolioIntro' },
    export: { title: 'detailExportTitle', description: 'detailExportDescription' }
  }[page];
  const legacyRoutes = {
    '#panel-import': 'import/index.html',
    '#import-process': 'import/index.html#import-process',
    '#import-shipping': 'import/index.html#import-shipping',
    '#import-products': 'import/portfolio/index.html#portfolio',
    '#custom-hologram': 'import/portfolio/index.html#custom-hologram',
    '#import-faq': 'import/index.html#import-faq',
    '#panel-export': 'export/index.html',
    '#export-capabilities': 'export/index.html#export-capabilities',
    '#export-products': 'export/index.html#export-products',
    '#pumice-stone': 'export/index.html#pumice-stone',
    '#export-buyers': 'export/index.html#export-buyers'
  };
  const HERO = {
    import: { label: 'importQuestion', placeholder: 'importPlaceholder', cta: 'navImportQuote' },
    export: { label: 'exportQuestion', placeholder: 'exportPlaceholder', cta: 'navExportInquiry' }
  };
  const NEED = { import: 'needImport', hologram: 'needHologram', export: 'needExport' };
  const header = document.querySelector('.site-header-inner');
  const nav = document.getElementById('site-nav');
  const navToggle = document.querySelector('.site-nav-toggle');
  const menus = [...nav.querySelectorAll('.site-menu')];
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const pageLinks = [...document.querySelectorAll('a[data-page-href]')];
  const heroButtons = [...document.querySelectorAll('[data-hero]')];
  const heroCta = document.getElementById('hero-cta');
  const heroInput = document.getElementById('hero-in');
  const needButtons = [...document.querySelectorAll('[data-need]')];
  const message = document.getElementById('f-msg');
  let locale = getInitialLanguage();
  let heroLine = 'import';
  let need = page === 'export' ? 'export' : 'import';
  let suggestedInquiry = '';

  function getInitialLanguage() {
    const requested = new URLSearchParams(window.location.search).get('lang');
    return Object.hasOwn(localeTags, requested) ? requested : 'en';
  }
  function localized(key) {
    return messages[key] ?? '';
  }
  async function loadMessages(language) {
    if (dictionaryCache[language]) return dictionaryCache[language];
    const url = new URL('../i18n/' + language + '.json', scriptUrl);
    const response = await fetch(url.href);
    if (!response.ok) throw new Error('Failed to load i18n dictionary: ' + language);
    const data = await response.json();
    dictionaryCache[language] = data;
    return data;
  }
  function localizedUrl(path) {
    const url = new URL(path, window.location.href);
    if (locale === 'en') url.searchParams.delete('lang');
    else url.searchParams.set('lang', locale);
    return url.href;
  }
  function followLegacyLink() {
    if (page === 'import' && ['#import-products', '#custom-hologram'].includes(window.location.hash)) {
      const target = window.location.hash === '#import-products' ? '#portfolio' : window.location.hash;
      window.location.replace(localizedUrl('portfolio/index.html' + target));
      return;
    }
    if (page !== 'home') return;
    const destination = legacyRoutes[window.location.hash];
    if (destination) window.location.replace(localizedUrl(destination));
  }
  function setActive(buttons, key, value) {
    buttons.forEach(function (button) {
      const selected = button.dataset[key] === value;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  function showHeroInquiry(line) {
    heroLine = line;
    const copy = HERO[line];
    setActive(heroButtons, 'hero', line);
    document.getElementById('hero-label').textContent = localized(copy.label);
    heroInput.placeholder = localized(copy.placeholder);
    heroCta.textContent = localized(copy.cta);
  }
  function showNeed(type) {
    need = type;
    setActive(needButtons, 'need', type);
    message.placeholder = localized(NEED[type]);
  }
  async function showLanguage(language) {
    const requestId = ++languageRequestId;
    let loaded;
    try {
      loaded = await loadMessages(language);
    } catch {
      return;
    }
    if (requestId !== languageRequestId) return;
    messages = loaded;
    locale = language;
    document.documentElement.lang = localeTags[locale];
    document.title = localized(pageCopy.title);
    document.querySelector('meta[name="description"]').content = localized(pageCopy.description);
    document.querySelector('meta[property="og:title"]').content = localized(pageCopy.title);
    document.querySelector('meta[property="og:description"]').content = localized(pageCopy.description);
    document.querySelectorAll('[data-t]').forEach(function (element) {
      element.textContent = localized(element.dataset.t);
    });
    document.querySelectorAll('[data-t-label]').forEach(function (element) {
      element.setAttribute('aria-label', localized(element.dataset.tLabel));
    });
    document.querySelectorAll('[data-t-placeholder]').forEach(function (element) {
      element.placeholder = localized(element.dataset.tPlaceholder);
    });
    document.querySelectorAll('[data-t-alt]').forEach(function (element) {
      element.alt = localized(element.dataset.tAlt);
    });
    pageLinks.forEach(function (link) {
      link.href = localizedUrl(link.dataset.pageHref);
    });
    setActive(languageButtons, 'language', locale);
    if (heroCta) showHeroInquiry(heroLine);
    showNeed(need);
  }
  function closeTradeMenus() {
    menus.forEach(function (menu) { menu.open = false; });
  }
  function showMobileNav(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('nav-open', open);
    if (!open) closeTradeMenus();
  }

  languageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      showLanguage(button.dataset.language);
      try { window.history.replaceState(null, '', localizedUrl(window.location.href)); } catch {}
    });
  });
  navToggle.addEventListener('click', function () {
    showMobileNav(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  menus.forEach(function (menu) {
    menu.querySelector('summary').addEventListener('click', function () {
      if (!menu.open) {
        menus.forEach(function (other) {
          if (other !== menu) other.open = false;
        });
      }
    });
  });
  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) showMobileNav(false);
  });
  header.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    const openMenu = menus.find(function (menu) { return menu.open; });
    if (openMenu) {
      closeTradeMenus();
      openMenu.querySelector('summary').focus();
    } else if (navToggle.getAttribute('aria-expanded') === 'true') {
      showMobileNav(false);
      navToggle.focus();
    }
  });
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { showMobileNav(false); });
  });

  heroButtons.forEach(function (button) {
    button.addEventListener('click', function () { showHeroInquiry(button.dataset.hero); });
  });
  heroCta?.addEventListener('click', function () {
    showNeed(heroLine);
    const value = heroInput.value.trim();
    if (value && !message.value) message.value = value;
  });
  needButtons.forEach(function (button) {
    button.addEventListener('click', function () { showNeed(button.dataset.need); });
  });
  document.querySelectorAll('[data-set-need]').forEach(function (link) {
    link.addEventListener('click', function () {
      showNeed(link.dataset.setNeed);
      if (link.dataset.inquiryProduct && (!message.value.trim() || message.value === suggestedInquiry)) {
        suggestedInquiry = localized(link.dataset.inquiryProduct);
        message.value = suggestedInquiry;
      }
    });
  });
  document.getElementById('quick-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('quick-form').hidden = true;
    document.getElementById('quick-done').hidden = false;
  });

  const filters = [...document.querySelectorAll('[data-portfolio-filter]')];
  const cards = [...document.querySelectorAll('[data-portfolio-product]')];
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      const category = button.dataset.portfolioFilter;
      setActive(filters, 'portfolioFilter', category);
      cards.forEach(function (card) {
        card.hidden = category !== 'portfolioAll' && card.dataset.portfolioProduct !== category;
      });
    });
  });
  function importDraftBody(fields) {
    return fields.map(function ([key, id]) {
      const value = document.getElementById(id)?.value.trim();
      return value ? localized(key) + ': ' + value : null;
    }).filter(Boolean).join('\r\n');
  }

  function openImportDraft(subject, body) {
    window.location.href = 'mailto:hello@fasmart.id?subject=' + encodeURIComponent(localized(subject)) + '&body=' + encodeURIComponent(body);
  }

  document.getElementById('import-contact-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    const subject = page === 'portfolio' ? 'portfolioSubject' : 'serviceContactSubject';
    const body = importDraftBody([['fullName', 'f-name'], ['company', 'f-co'], ['email', 'f-mail'], ['whatsappPhone', 'f-wa'], ['message', 'f-msg']]);
    const whatsapp = event.submitter?.dataset.whatsapp;
    if (whatsapp) {
      const url = new URL(whatsapp);
      url.searchParams.set('text', localized(subject) + '\n\n' + body);
      window.location.href = url.href;
    } else {
      openImportDraft(subject, body);
    }
  });
  document.getElementById('import-callback-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    openImportDraft('serviceCallbackSubject', importDraftBody([['whatsappNumber', 'q-wa']]));
  });
  const testimonialTrack = document.getElementById('partner-testimonials-track');
  if (testimonialTrack) {
    const controls = document.querySelector('.partner-carousel-controls');
    const next = controls.querySelector('[data-testimonial-next]');
    function syncTestimonialControls() {
      controls.hidden = testimonialTrack.scrollWidth - testimonialTrack.clientWidth <= 1;
    }
    next.addEventListener('click', function () {
      const limit = testimonialTrack.scrollWidth - testimonialTrack.clientWidth;
      if (limit <= 1) return;
      if (testimonialTrack.scrollLeft >= limit - 1) {
        testimonialTrack.scrollBy({ left: -testimonialTrack.scrollLeft });
        return;
      }
      const [first, second] = testimonialTrack.children;
      const step = second ? second.offsetLeft - first.offsetLeft : testimonialTrack.clientWidth;
      testimonialTrack.scrollBy({ left: Math.min(step, limit - testimonialTrack.scrollLeft) });
    });
    window.addEventListener('resize', syncTestimonialControls);
    syncTestimonialControls();
  }
  window.addEventListener('hashchange', followLegacyLink);
  showLanguage(locale);
  followLegacyLink();
})();
