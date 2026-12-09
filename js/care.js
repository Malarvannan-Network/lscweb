/* =========================================================
   Laptop care tips player (home page)
   Plays the animated tips like short videos: auto-advances,
   pauses when scrolled out of view, has back / pause / next.
   ========================================================= */
(function () {
  const root = document.querySelector('[data-care]');
  if (!root) return;

  const scenes = Array.from(root.querySelectorAll('.care-scene'));
  const segs = Array.from(root.querySelectorAll('.care-seg'));
  const count = root.querySelector('.care-count');
  const toggle = root.querySelector('[data-care-toggle]');
  const DURATION = 6500;                                   // ms per tip (matches CSS progress bar)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = -1, timer = null, startedAt = 0, remaining = DURATION;
  let userPaused = reduceMotion, offscreen = true;

  function isPaused() { return userPaused || offscreen; }

  function show(n) {
    index = (n + scenes.length) % scenes.length;
    scenes.forEach((s, k) => { s.classList.remove('is-active'); s.setAttribute('aria-hidden', String(k !== index)); });
    segs.forEach((g, k) => { g.classList.toggle('done', k < index); g.classList.remove('run'); });
    void root.offsetWidth;                                 // restart CSS animations
    scenes[index].classList.add('is-active');
    segs[index].classList.add('run');
    count.textContent = `Tip ${index + 1} of ${scenes.length}`;
    remaining = DURATION;
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    root.classList.toggle('is-paused', isPaused());
    if (isPaused()) return;
    startedAt = performance.now();
    timer = setTimeout(() => show(index + 1), remaining);
  }

  function freeze() {                                      // stop the clock, keep the remaining time
    if (timer && !isPaused()) remaining -= performance.now() - startedAt;
    clearTimeout(timer); timer = null;
  }

  function setUserPaused(p) {
    freeze();
    userPaused = p;
    toggle.setAttribute('aria-label', p ? 'Play tips' : 'Pause tips');
    root.classList.toggle('user-paused', p);
    schedule();
  }

  toggle.addEventListener('click', () => setUserPaused(!userPaused));
  root.querySelector('[data-care-next]').addEventListener('click', () => show(index + 1));
  root.querySelector('[data-care-prev]').addEventListener('click', () => show(index - 1));
  if (reduceMotion) { root.classList.add('user-paused'); toggle.setAttribute('aria-label', 'Play tips'); }

  // Start when the player is in view and the intro overlay has closed; pause otherwise
  let inView = !('IntersectionObserver' in window);
  function update() {
    freeze();
    offscreen = !inView || document.body.classList.contains('lsc-intro-open');
    if (index === -1 && !offscreen) show(0); else schedule();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); }, { threshold: 0.35 }).observe(root);
  }
  document.addEventListener('lsc-intro-closed', update);
  update();
})();
