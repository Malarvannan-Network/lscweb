/* =========================================================
   LSC home-page intro
   Smoke rises → laptop opens in the centre → screen powers on
   → prompt with "Chat on WhatsApp" / "Enter website".
   Shown once per browser session. Needs js/site.js loaded first.
   ========================================================= */
(function () {
  const SEEN_KEY = 'lscIntroSeen';
  const forceShow = location.hash === '#intro';          // add #intro to the URL to replay it
  if (location.search.includes('nointro')) return;            // add ?nointro to skip it (testing)
  if (!forceShow && sessionStorage.getItem(SEEN_KEY)) return;
  sessionStorage.setItem(SEEN_KEY, '1');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const overlay = document.createElement('div');
  overlay.className = 'lsc-intro';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Welcome to LSC Laptop Service');
  overlay.innerHTML = `
    <canvas class="lsc-smoke" aria-hidden="true"></canvas>
    <button type="button" class="lsc-skip" data-close>Skip ✕</button>

    <div class="lsc-stage">
      <div class="lsc-laptop">
        <div class="lsc-lid">
          <div class="lsc-screen">
            <div class="lsc-glow" aria-hidden="true"></div>
            <div class="lsc-prompt">
              <img src="Picture/logo.jpeg" alt="LSC Laptop Service" class="lsc-logo" />
              <p class="lsc-kicker">LSC Laptop Service · Thanjavur</p>
              <h2 class="lsc-title">Laptop problem?<br/><span>We'll fix it.</span></h2>
              <div class="lsc-actions">
                <a data-wa="Hi LSC Laptop Service, I need help with my laptop." class="btn btn-wa lsc-btn">${WA_ICON}<span>Chat on WhatsApp</span></a>
                <button type="button" class="btn lsc-btn lsc-enter" data-close>Enter website →</button>
              </div>
            </div>
          </div>
        </div>
        <div class="lsc-base" aria-hidden="true"><span></span></div>
        <div class="lsc-shadow" aria-hidden="true"></div>
      </div>
    </div>`;

  document.body.appendChild(overlay);
  document.body.classList.add('lsc-intro-open');

  // WhatsApp link on the laptop screen
  const wa = overlay.querySelector('[data-wa]');
  wa.href = waLink(wa.dataset.wa);
  wa.target = '_blank';
  wa.rel = 'noopener';

  /* ---------- Smoke ---------- */
  const canvas = overlay.querySelector('.lsc-smoke');
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let W = 0, H = 0, running = !reduceMotion, particles = [], start = performance.now();

  // One soft puff, drawn once and reused for every particle
  const puff = document.createElement('canvas');
  puff.width = puff.height = 128;
  const pctx = puff.getContext('2d');
  const grad = pctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(190,210,240,0.55)');
  grad.addColorStop(0.45, 'rgba(150,175,215,0.22)');
  grad.addColorStop(1, 'rgba(120,150,200,0)');
  pctx.fillStyle = grad;
  pctx.fillRect(0, 0, 128, 128);

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function spawn(burst) {
    const cx = W / 2, baseY = H * 0.62;
    const spread = Math.min(W, 900) * (burst ? 0.55 : 0.45);
    particles.push({
      x: cx + (Math.random() - 0.5) * spread,
      y: baseY + Math.random() * 60,
      r: 40 + Math.random() * 60,
      grow: 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * (burst ? 1.6 : 0.5),
      vy: -(0.35 + Math.random() * (burst ? 1.4 : 0.7)),
      life: 0,
      max: 260 + Math.random() * 220,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.004,
      peak: burst ? 0.9 : 0.55
    });
  }

  let burstDone = false;
  function frame(now) {
    if (!running) return;
    const t = now - start;
    ctx.clearRect(0, 0, W, H);

    // Steady smoke from the start; a big puff as the lid opens (~1.1s)
    if (particles.length < 140) spawn(false);
    if (!burstDone && t > 1100) { for (let i = 0; i < 45; i++) spawn(true); burstDone = true; }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.x += p.vx + Math.sin((p.life + i) * 0.02) * 0.35;
      p.y += p.vy;
      p.r += p.grow;
      p.rot += p.vr;
      const k = p.life / p.max;
      const alpha = (k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8) * p.peak;
      if (k >= 1) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(alpha, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.drawImage(puff, -p.r, -p.r, p.r * 2, p.r * 2);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  if (running) requestAnimationFrame(frame);

  /* ---------- Close ---------- */
  function close() {
    overlay.classList.add('lsc-leaving');
    document.body.classList.remove('lsc-intro-open');
    document.dispatchEvent(new Event('lsc-intro-closed'));
    setTimeout(() => {
      running = false;
      window.removeEventListener('resize', resize);
      document.removeEventListener('keydown', onKey);
      overlay.remove();
    }, 700);
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  overlay.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  document.addEventListener('keydown', onKey);
  setTimeout(() => overlay.querySelector('.lsc-enter').focus({ preventScroll: true }), reduceMotion ? 0 : 2800);
})();
