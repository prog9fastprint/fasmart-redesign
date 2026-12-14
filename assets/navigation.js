(()=>{
const siteHeader=document.querySelector('.site-header');
const header=siteHeader.querySelector('.site-header-inner');
const nav=header.querySelector('#site-nav');
const navToggle=header.querySelector('.site-nav-toggle');
const menus=[...nav.querySelectorAll('.site-menu')];
function closeTradeMenus() {
    menus.forEach(function (menu) { menu.open = false; });
  }
  function showMobileNav(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('nav-open', open);
    if (!open) closeTradeMenus();
  }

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

  const labels={"zh":{"navExport":"出口","navMenu":"菜单","navTouch":"联系我们","navContact":"联系我们","mainNav":"主导航","navImport":"进口","importService":"进口服务","languageSelector":"语言","importPortfolio":"进口案例","navHome":"首页"},"en":{"navExport":"Export","navMenu":"Menu","navTouch":"Contact Us","navContact":"Contact","mainNav":"Main navigation","navImport":"Import","importService":"Import Service","languageSelector":"Language","importPortfolio":"Import Portfolio","navHome":"Home"},"id":{"navExport":"Ekspor","navMenu":"Menu","navTouch":"Hubungi Kami","navContact":"Kontak","mainNav":"Navigasi utama","navImport":"Impor","importService":"Layanan Impor","languageSelector":"Bahasa","importPortfolio":"Portofolio Impor","navHome":"Beranda"}};
const portfolio=siteHeader.hasAttribute('data-portfolio');
function syncLabels(language){
 const copy=labels[language];
 header.querySelectorAll('[data-t]').forEach(el=>{if(copy[el.dataset.t])el.textContent=copy[el.dataset.t]});
 header.querySelectorAll('[data-t-label]').forEach(el=>el.setAttribute('aria-label',copy[el.dataset.tLabel]));
 header.querySelectorAll('[data-language]').forEach(b=>{
 b.setAttribute('aria-pressed',String(b.dataset.language===language));
 b.classList.toggle('is-active',b.dataset.language===language);
 });
 header.querySelectorAll('[data-page-href]').forEach(a=>{
 const url=new URL(a.dataset.pageHref,location.href);
 url.searchParams.set('lang',language);
 a.href=url.href;
 });
 if(portfolio){
 siteHeader.lang=language==='zh'?'zh-Hans':language;window.dispatchEvent(new CustomEvent('fasmart:language',{detail:language}));
 document.querySelectorAll('a[href]').forEach(a=>{
 if(siteHeader.contains(a)||!a.getAttribute('href').split(/[?#]/)[0].endsWith('.html')) return;
 const url=new URL(a.href);
 if(url.origin===location.origin){url.searchParams.set('lang',language);a.href=url.href}
 });
 }
}
const initial=new URL(location.href).searchParams.get('lang');
syncLabels(Object.hasOwn(labels,initial)?initial:'en');
if(portfolio)header.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',()=>{
 const url=new URL(location.href);url.searchParams.set('lang',b.dataset.language);
 history.replaceState(null,'',url);syncLabels(b.dataset.language);
}));
else new MutationObserver(()=>syncLabels(document.documentElement.lang.slice(0,2))).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();