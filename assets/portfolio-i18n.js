(() => {
  const tags = {id:'id', en:'en', zh:'zh-Hans'};
  const base = new URL('../i18n/', document.currentScript.src);
  const cache = new Map();
  const header = document.querySelector('[data-portfolio]');
  const product = document.querySelector('.crumb strong')?.textContent.trim() || '';
  const originalTitle = document.title;
  const nodes = [];
  const attributes = [];
  const variants = document.querySelector('.variants');
  const spec = variants && [...document.querySelectorAll('.pair dt')].find(dt =>
    dt.textContent.trim() === variants.querySelector('input').dataset.summary.split(':')[0]);
  let current = 'id', copy = {}, latest = 0;
  const tr = text => Object.hasOwn(copy, text) ? copy[text] : text;
  function collect(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.data.trim() || header.contains(node) ||
          node.parentElement?.closest('style, script, title, textarea, noscript')) continue;
      nodes.push([node,node.data]);
    }
    for (const el of root.querySelectorAll('[alt],[placeholder],[aria-label],meta[name=description],meta[property="og:title"]')) {
      if (header.contains(el)) continue;
      for (const key of ['alt','placeholder','aria-label','content']) {
        if (el.hasAttribute(key)) attributes.push([el,key,el.getAttribute(key)]);
      }
    }
    for (const template of root.querySelectorAll('template')) collect(template.content);
  }
  if(spec) spec.dataset.variantKey=spec.textContent.trim();
  collect(document);
  function refreshVariant(){
    const chosen = variants?.querySelector('input:checked');
    if (!chosen) return;
    if (spec) spec.nextElementSibling.textContent = chosen.nextElementSibling.textContent;
    const original = document.getElementById('photos-'+chosen.value).content.querySelector('img');
    if (original) document.querySelectorAll('.gallery .big img,dialog img').forEach(el=>el.alt=original.alt);
  }
  function render(lang, messages) {
    current = lang;
    copy = messages;
    document.documentElement.lang = tags[lang];
    document.title = tr(originalTitle.split(' | ')[0]) + ' | Fasmart';
    for (const [node,source] of nodes) node.data = source.replace(source.trim(),()=>tr(source.trim()));
    for (const [el,key,value] of attributes) el.setAttribute(key,tr(value));
    const all = document.querySelector('[data-filter=""]');
    if (all) all.textContent = tr('Semua Produk (15)').replace(/\d+/,document.querySelectorAll('#list > a').length);
    document.getElementById('quick-phone')?.setCustomValidity('');
    refreshVariant();
  }
  async function load(lang){
    if(location.protocol !== 'file:'){
      try {
        const response=await fetch(new URL(lang+'.json',base));
        if(response.ok){
          const data=await response.json();
          if(data.portfolioText) return data.portfolioText;
        }
      } catch { /* Use the bundled translations when offline. */ }
    }
    if(!cache.has('fallback')) cache.set('fallback',new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=new URL('portfolio-local.js',base);
      script.onload=()=>resolve(window.fasmartPortfolioText);
      script.onerror=reject;
      document.head.append(script);
    }));
    return (await cache.get('fallback'))[lang];
  }
  async function change(lang){
    const id=++latest;
    if(!Object.hasOwn(tags,lang)) lang='en';
    if(lang==='id') return render('id',{});
    if(!cache.has(lang)) cache.set(lang,load(lang));
    try {
      const messages=await cache.get(lang);
      if(id===latest) render(lang,messages);
    } catch{
      cache.delete(lang);
      if(id===latest) render('id',{});
    }
  }
  window.addEventListener('fasmart:language',e=>change(e.detail));
  window.contactURL = function(form,method) {
    const data = new FormData(form);
    const quick = form.id==='quick';
    const need=data.get('need');
    const lines=[quick ? tr('Halo Fasmart, saya tertarik dengan layanan')+' '+tr(need)+(current==='zh'?'。':'.') :
      tr('Halo Fasmart, saya ingin mengajukan permintaan impor.')];
    if(product && need!=='Ekspor dari Indonesia') lines.push(tr('Referensi produk')+': '+tr(product));
    if(quick){
      method='wa';
      const phone=data.get('phone').trim().replace(/[\s()-]/g,'');
      if(!/^\+?[0-9]{8,15}$/.test(phone)||/^\+?0+$/.test(phone)){
        const input=form.elements.phone;
        input.setCustomValidity(tr('Masukkan nomor WhatsApp yang terdiri dari 8 sampai 15 angka.'));
        input.reportValidity();
        return null;
      }
      lines.push(tr('Mohon hubungi saya melalui WhatsApp.'));
    }
    for(const [key,label] of Object.entries({person:'Nama',company:'Perusahaan',email:'Email',phone:'WhatsApp',message:'Pesan'})){
      const val=data.get(key)?.trim();
      if(val)lines.push(tr(label)+': '+val);
    }
    const chosen=variants?.querySelector('input:checked');
    if(chosen && need!=='Ekspor dari Indonesia') lines.push(chosen.dataset.summary.split(': ').map(tr).join(': '));
    const body=encodeURIComponent(lines.join('\n'));
    const subject=[tr('Permintaan impor'),tr(product)].filter(Boolean).join(' — ');
    return method==='email'?'mailto:hello@fasmart.id?subject='+encodeURIComponent(subject)+'&body='+body:'https://wa.me/6285810457888?text='+body;
  };
  document.getElementById('quick-phone').addEventListener('input',e=>e.target.setCustomValidity(''));
  for(const form of document.querySelectorAll('#contact form')){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const target=window.contactURL(form,e.submitter?.value);
      if(target)location.href=target;
    });
  }
})();