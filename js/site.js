/* =========================================================
   LSC Laptop Service – shared site script
   Change shop details HERE and every page updates.
   ========================================================= */
const LSC = {
  name: 'LSC Laptop Service',
  whatsapp: '917418013328',          // country code + number, digits only
  phone: '+917418013328',            // used for tel: links
  phoneDisplay: '+917418013328',
  email: 'laptopsystemcare@gmail.com',
  addressLines: ['Aranmanai Road, near Anjaneyar Koil', 'Someshwaram, Thanjavur', 'Tamil Nadu – 613001'],
  hours: [['Mon – Sat', '9:00 AM – 7:00 PM'], ['Sunday', 'By appointment']],
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Aranmanai+Road+Someshwaram+Thanjavur+613001',
  defaultMessage: 'Hi LSC Laptop Service, I need help with my laptop.',
  instagram: 'https://www.instagram.com/',   // ← paste your Instagram profile link here
  youtube: {
    url: 'https://www.youtube.com/@LSC-Laptop-Service',
    channelId: 'UCUa4hsvWgDQe0RgFRcVlo5A'
  }
};

/* Shown instantly, and used if the live feed can't be loaded.
   The live list replaces it automatically, so it never needs editing. */
const YT_FALLBACK = [
  { id: '1EnTFeulMPI', title: 'குறைந்த விலையில் Dell Desktop வாங்கலாமா? i3 vs i5 😱 எது Best? Full Comparison!', date: '2026-12-05' },
  { id: '5rzyoaiPp_I', title: 'Government Office PC-க்கே இந்த நிலைமையா! 😳', date: '2026-12-04' },
  { id: 'YTdjg_oEwko', title: 'SSD PRICE DOWN!', date: '2026-12-03' },
  { id: 'IS8IlGzlPo8', title: 'Sunday எனக்கு வந்த சோதனை😭', date: '2026-12-02' },
  { id: 'I65XIhcP3YI', title: 'GTA 6-க்கு எவ்வளவு Powerful PC தேவை? உங்க PC Fail ஆகுமா? 2027', date: '2026-12-01' },
  { id: 'jWC6kmq14Gw', title: 'HP Laptop Full Service 🔥', date: '2026-11-28' }
];

function waLink(message) {
  return 'https://wa.me/' + LSC.whatsapp + '?text=' + encodeURIComponent(message || LSC.defaultMessage);
}
function openWhatsApp(message) {
  const url = waLink(message);
  const win = window.open(url, '_blank', 'noopener');
  if (!win) window.location.href = url;   // popup blocked → open in same tab
}

const WA_ICON = '<svg class="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5c0-5.19 4.23-9.42 9.43-9.42a9.37 9.37 0 0 1 9.41 9.43c0 5.2-4.23 9.42-9.43 9.42zm8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.07c0 2 .52 3.95 1.52 5.66L.62 23.25l5.65-1.48a11.3 11.3 0 0 0 5.78 1.47h.01c6.24 0 11.32-5.08 11.33-11.32 0-3.03-1.18-5.87-3.32-8.01z"/></svg>';

const NAV = [
  ['index.html', 'Home', 'home'],
  ['gallery.html', 'Our Work', 'gallery'],
  ['about.html', 'About', 'about'],
  ['faq.html', 'FAQ', 'faq'],
  ['contact.html', 'Find Us', 'contact']
];

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  const page = document.body.dataset.page;
  const desktop = NAV.map(([href, label, key]) =>
    `<a href="${href}" class="nav-link ${key === page ? 'active' : ''}"${key === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const mobile = NAV.map(([href, label, key]) =>
    `<a href="${href}" class="block px-4 py-3 rounded-xl font-semibold ${key === page ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}">${label}</a>`).join('');

  el.outerHTML = `
  <header class="site-header" id="site-header-bar">
    <div class="nav-pill">
      <a href="index.html" class="flex items-center gap-3 shrink-0">
        <img src="Picture/logo.jpeg" alt="LSC Laptop Service logo" class="h-10 w-10 rounded-full object-cover bg-white" />
        <span class="leading-tight">
          <span class="nav-brand-name block font-extrabold text-base">LSC</span>
          <span class="nav-brand-sub block text-[11px] font-semibold">Laptop Service · Thanjavur</span>
        </span>
      </a>
      <nav class="hidden lg:flex items-center gap-1" aria-label="Main">${desktop}</nav>
      <div class="flex items-center gap-2">
        <a data-wa class="btn btn-wa btn-sm hidden sm:inline-flex">${WA_ICON}<span>Contact Us</span></a>
        <button id="menu-btn" class="menu-btn lg:hidden w-11 h-11 rounded-full flex items-center justify-center" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-width="2" d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="mobile-panel hidden lg:hidden space-y-1">
      ${mobile}
      <a data-wa class="btn btn-wa w-full mt-2">${WA_ICON}<span>Contact Us on WhatsApp</span></a>
    </div>
  </header>`;

  const bar = document.getElementById('site-header-bar');
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
    bar.classList.toggle('scrolled', open || window.scrollY > 40);
  });
  const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 40 || !menu.classList.contains('hidden'));
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.outerHTML = `
  <footer class="dark-hero pt-20 pb-10">
    <div class="max-w-6xl mx-auto px-5">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <div class="flex items-center gap-3 mb-5">
            <img src="Picture/logo.jpeg" alt="" class="h-12 w-12 rounded-full object-cover bg-white" />
            <span class="text-white font-extrabold text-xl tracking-tight">${LSC.name}</span>
          </div>
          <p class="text-slate-400 leading-relaxed max-w-sm mb-6">Independent laptop repair &amp; upgrade centre in Thanjavur. Honest diagnosis, quality parts, fixed fast.</p>
          <div class="flex flex-wrap gap-2">
            <a data-wa class="btn btn-wa btn-sm">${WA_ICON}<span>WhatsApp Us</span></a>
            <a href="${LSC.youtube.url}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">YouTube</a>
            <a href="${LSC.instagram}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">Instagram</a>
          </div>
        </div>
        <div class="lg:col-span-3">
          <h4 class="text-white font-bold mb-4">Ask us about</h4>
          <ul class="space-y-2.5 text-sm text-slate-400">
            <li><a data-wa="Hi LSC, I need a screen replacement for my laptop." class="hover:text-white">Screen replacement</a></li>
            <li><a data-wa="Hi LSC, I have a battery / charging problem." class="hover:text-white">Battery &amp; charging</a></li>
            <li><a data-wa="Hi LSC, I want an SSD / RAM upgrade." class="hover:text-white">SSD &amp; RAM upgrade</a></li>
            <li><a data-wa="Hi LSC, my laptop is not turning on." class="hover:text-white">Motherboard repair</a></li>
            <li><a data-wa="Hi LSC, I need a laptop spare part: " class="hover:text-white">Spare parts enquiry</a></li>
          </ul>
        </div>
        <div class="lg:col-span-4">
          <h4 class="text-white font-bold mb-4">Visit the shop</h4>
          <p class="text-sm text-slate-400 leading-relaxed mb-3">${LSC.addressLines.join('<br/>')}</p>
          <ul class="space-y-1.5 text-sm text-slate-400 mb-4">
            ${LSC.hours.map(([d, t]) => `<li><span class="text-slate-300 font-semibold">${d}:</span> ${t}</li>`).join('')}
            <li><a href="mailto:${LSC.email}" class="hover:text-white break-all">${LSC.email}</a></li>
          </ul>
          <a href="${LSC.mapsLink}" target="_blank" rel="noopener" class="text-sm font-semibold text-blue-300 hover:text-white">Get directions →</a>
        </div>
      </div>
      <div class="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
        <p>© ${new Date().getFullYear()} ${LSC.name}, Thanjavur. All rights reserved.</p>
        <p>Independent service centre – not affiliated with any laptop brand.</p>
      </div>
    </div>
  </footer>
  <a data-wa class="wa-float" aria-label="Chat with LSC on WhatsApp"><span class="wa-pulse"></span>${WA_ICON}<span class="wa-text">Chat on WhatsApp</span></a>`;
}

/* Every element with data-wa becomes a WhatsApp link.
   data-wa="custom message" sets the pre-filled text. */
function wireWhatsAppLinks() {
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

/* Forms with data-wa-form send their fields as a WhatsApp message.
   Each field's label comes from data-label (or its name). */
function wireWhatsAppForms() {
  document.querySelectorAll('form[data-wa-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [form.dataset.waForm || 'Hi LSC Laptop Service, I would like to enquire about a repair.', ''];
      form.querySelectorAll('input, select, textarea').forEach(f => {
        const v = (f.value || '').trim();
        if (v && f.type !== 'submit') lines.push(`*${f.dataset.label || f.name}:* ${v}`);
      });
      openWhatsApp(lines.join('\n'));
    });
  });
}

/* Simple text replacements: data-lsc="phoneDisplay" etc. */
function fillShopDetails() {
  document.querySelectorAll('[data-wa-icon]').forEach(el => { el.outerHTML = WA_ICON; });
  document.querySelectorAll('[data-lsc]').forEach(el => { el.textContent = LSC[el.dataset.lsc]; });
  document.querySelectorAll('[data-tel]').forEach(el => { el.href = 'tel:' + LSC.phone; });
}

/* ---------- YouTube: latest videos ----------
   Any element with data-yt-videos (optional data-count="6") gets a grid of the
   channel's newest uploads. Clicking a video plays it right on the page. */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function ytCard(v) {
  const date = new Date(v.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  return `
  <article class="card card-hover overflow-hidden flex flex-col">
    <button type="button" class="yt-thumb" data-yt-id="${esc(v.id)}" aria-label="Play: ${esc(v.title)}">
      <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" />
      <span class="yt-play"><svg viewBox="0 0 68 48" class="w-16 h-12"><path d="M66.5 7.7a8.6 8.6 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.6 8.6 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.6 8.6 0 0 0 6 6c5.3 1.4 26.5 1.4 26.5 1.4s21.2 0 26.5-1.4a8.6 8.6 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#FF0000"/><path d="M45 24 27 14v20" fill="#fff"/></svg></span>
    </button>
    <div class="p-4 flex-1 flex flex-col">
      <h3 class="font-semibold text-slate-900 text-sm leading-snug line-clamp-2 mb-2">${esc(v.title)}</h3>
      <div class="mt-auto flex justify-between items-center text-xs text-slate-400">
        <span>${date}</span>
        <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener" class="hover:text-red-600">Watch on YouTube ↗</a>
      </div>
    </div>
  </article>`;
}
function drawVideos(box, videos) {
  box.innerHTML = videos.slice(0, +box.dataset.count || 6).map(ytCard).join('');
}
async function renderYouTube() {
  const boxes = document.querySelectorAll('[data-yt-videos]');
  if (!boxes.length) return;
  boxes.forEach(b => drawVideos(b, YT_FALLBACK));

  // Live list: YouTube's feed, read through rss2json (YouTube blocks direct browser reads).
  try {
    const feed = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + LSC.youtube.channelId;
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(feed), { signal: ctrl.signal });
    const data = await res.json();
    const live = (data.items || []).map(it => {
      const m = (it.guid || '').match(/yt:video:([\w-]{11})/) || (it.link || '').match(/(?:v=|shorts\/)([\w-]{11})/);
      return m && { id: m[1], title: it.title, date: (it.pubDate || '').replace(' ', 'T') };
    }).filter(Boolean);
    if (live.length) boxes.forEach(b => drawVideos(b, live));
  } catch (e) { /* keep fallback list */ }
}
// Click a thumbnail → play inline
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-yt-id]');
  if (!btn) return;
  btn.outerHTML = `<div class="yt-thumb"><iframe src="https://www.youtube-nocookie.com/embed/${esc(btn.dataset.ytId)}?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
});

/* Official YouTube Subscribe button: one click subscribes a visitor who is
   signed in to YouTube in that browser (others get YouTube's sign-in prompt).
   Put <div data-yt-subscribe></div> anywhere to show it. */
function renderSubscribeButtons() {
  const slots = document.querySelectorAll('[data-yt-subscribe]');
  if (!slots.length) return;
  slots.forEach(s => {
    s.innerHTML = `<div class="g-ytsubscribe" data-channelid="${LSC.youtube.channelId}" data-layout="default" data-count="default"></div>`;
  });
  const sc = document.createElement('script');
  sc.src = 'https://apis.google.com/js/platform.js';
  sc.async = true;
  document.body.appendChild(sc);
}

renderHeader();
renderFooter();
renderYouTube();
renderSubscribeButtons();
fillShopDetails();
wireWhatsAppLinks();
wireWhatsAppForms();

/* Cards fade up gently as they scroll into view */
(function revealOnScroll() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    io.unobserve(el);
    // afterwards hand back the card's own hover animation
    setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }, 900);
  }), { threshold: 0.12 });
  document.querySelectorAll('section .card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 80 + 'ms';
    io.observe(el);
  });
})();
