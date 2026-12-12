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
  const NEED = { import: 'needImport', hologram: 'needHologram', export: 'needExport' };
  const siteHeader = document.querySelector('.site-header');
  const header = document.querySelector('.site-header-inner');
  const nav = document.getElementById('site-nav');
  const navToggle = document.querySelector('.site-nav-toggle');
  const menus = [...nav.querySelectorAll('.site-menu')];
  const languageButtons = [...document.querySelectorAll('[data-language]')];
  const pageLinks = [...document.querySelectorAll('a[data-page-href]')];
  const needButtons = [...document.querySelectorAll('[data-need]')];
  const message = document.getElementById('f-msg');
  let locale = getInitialLanguage();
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
  function syncHeaderScroll() {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  const desktopNavMedia = window.matchMedia('(min-width: 1041px)');
  desktopNavMedia.addEventListener?.('change', function (event) {
    if (event.matches) showMobileNav(false);
  });

  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) {
      showMobileNav(false);
    } else if (!event.target.closest('.site-menu')) {
      closeTradeMenus();
    }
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
  const quickNeedButtons = [...document.querySelectorAll('#q-need [data-quick-need]')];
  quickNeedButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setActive(quickNeedButtons, 'quickNeed', button.dataset.quickNeed);
    });
  });
  const quickInput = document.getElementById('q-wa');
  quickInput?.addEventListener('input', function () {
    const done = document.getElementById('quick-done');
    if (done) done.hidden = true;
  });
  document.getElementById('quick-form')?.addEventListener('submit', function (event) {
    event.preventDefault();
    const input = document.getElementById('q-wa');
    if (input && !input.reportValidity()) return;
    const phone = input?.value.trim() || '';
    const needKey = document.querySelector('#q-need .is-active')?.dataset.quickNeed;
    const label = needKey ? localized('quickRequest') + ' (' + localized(needKey) + ')' : localized('quickRequest');
    const text = label + ': ' + phone;
    const url = new URL('https://wa.me/6285810457888');
    url.searchParams.set('text', text);
    window.open(url.href, '_blank', 'noopener,noreferrer');
    document.getElementById('quick-done').hidden = false;
  });

  const portfolioToolbar = document.querySelector('.portfolio-toolbar');
  if (portfolioToolbar) {
    const filters = [...portfolioToolbar.querySelectorAll('[data-portfolio-filter]')];
    const products = [...document.querySelectorAll('[data-portfolio-product]')];
    const count = document.getElementById('portfolio-result-count');
    if (count) count.textContent = products.length;
    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        const category = button.dataset.portfolioFilter;
        setActive(filters, 'portfolioFilter', category);
        let visible = 0;
        products.forEach(function (product) {
          const matches = category === 'portfolioAll' || product.dataset.portfolioProduct === category;
          product.hidden = !matches;
          if (matches) visible++;
        });
        if (count) count.textContent = visible;
      });
    });
    portfolioToolbar.hidden = false;
  }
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
  const HOME_SUBJECT = { import: 'importChina', hologram: 'hologram', export: 'exportIndonesia' };
  document.querySelector('#home-contact-form, #export-inquiry')?.addEventListener('submit', function (event) {
    event.preventDefault();
    const subject = HOME_SUBJECT[need] || 'contactUs';
    const body = importDraftBody([['fullName', 'f-name'], ['company', 'f-co'], ['email', 'f-mail'], ['whatsappPhone', 'f-wa'], ['message', 'f-msg']]);
    const whatsapp = event.submitter?.dataset.whatsapp;
    if (whatsapp) {
      const url = new URL(whatsapp);
      const messageText = body ? localized(subject) + '\n\n' + body : localized(subject);
      url.searchParams.set('text', messageText);
      window.open(url.href, '_blank', 'noopener,noreferrer');
    } else {
      openImportDraft(subject, body);
    }
  });
  const marqueeStage = document.getElementById('partner-marquee-stage');
  if (marqueeStage) {
    marqueeStage.querySelectorAll('.hm-marquee-track').forEach(function (track) {
      const group = track.querySelector('.hm-marquee-group');
      if (!group || track.children.length > 1) return;
      const clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  }
  const routeLedger = document.querySelector('body[data-page="import"] .imp-route-ledger');
  if (routeLedger) {
    const routeRows = [...routeLedger.querySelectorAll('.imp-route-row')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let routeRaf = 0;

    function updateRouteTimeline() {
      routeRaf = 0;
      if (!routeRows.length) return;
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.58;
      const centers = routeRows.map(function (row) {
        const icon = row.querySelector('.imp-route-icon') || row;
        const rect = icon.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const lastRect = routeRows[routeRows.length - 1].getBoundingClientRect();
      const atBottom = lastRect.bottom <= vh * 0.92;

      let activeIdx = -1;
      for (let i = 0; i < centers.length; i += 1) {
        if (centers[i] <= triggerY) activeIdx = i;
      }
      if (atBottom) activeIdx = routeRows.length - 1;

      routeRows.forEach(function (row, idx) {
        row.classList.toggle('is-active', idx === activeIdx);
        row.classList.toggle('is-reached', idx < activeIdx);
        if (idx < routeRows.length - 1) {
          let progress = 0;
          if (atBottom || idx < activeIdx) {
            progress = 1;
          } else if (idx === activeIdx) {
            const span = centers[idx + 1] - centers[idx];
            progress = span > 0 ? Math.max(0, Math.min(1, (triggerY - centers[idx]) / span)) : 1;
          }
          if (reducedMotion.matches) progress = idx < activeIdx ? 1 : 0;
          row.style.setProperty('--seg-progress', progress.toFixed(4));
        }
      });
    }

    function scheduleRouteTimeline() {
      if (!routeRaf) routeRaf = window.requestAnimationFrame(updateRouteTimeline);
    }

    window.addEventListener('scroll', scheduleRouteTimeline, { passive: true });
    window.addEventListener('resize', scheduleRouteTimeline, { passive: true });
    updateRouteTimeline();
  }
  window.addEventListener('hashchange', followLegacyLink);
  showLanguage(locale);
  followLegacyLink();
})();
