/* ===== reveal-on-scroll ===== */
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('[data-reveal]');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  // Immediately reveal anything already in the viewport on load
  function revealIfVisible() {
    els.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh * 0.92 && r.bottom > 0) {
        var d = el.dataset.delay || 0;
        setTimeout(function () { el.classList.add('is-in'); }, parseInt(d, 10));
      }
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var d = entry.target.dataset.delay || 0;
        setTimeout(function () { entry.target.classList.add('is-in'); }, parseInt(d, 10));
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });

  els.forEach(function (el) { io.observe(el); });

  // Fallback: ensure on-load visibility even if observer is slow / iframe quirk
  revealIfVisible();
  window.addEventListener('load', revealIfVisible);
  // Safety net — guarantee everything ends up visible after 1.5s
  setTimeout(function () {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }, 1500);
})();

/* ===== Subtle parallax on hero (mouse move + scroll) ===== */
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  var stage = document.querySelector('[data-parallax-stage]');
  if (!stage) return;
  var els = stage.querySelectorAll('[data-parallax]');
  if (!els.length) return;

  var mx = 0, my = 0, sy = 0;
  var tx = 0, ty = 0, tsy = 0;

  stage.addEventListener('mousemove', function (e) {
    var r = stage.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width  - 0.5) * 2;
    ty = ((e.clientY - r.top)  / r.height - 0.5) * 2;
  });
  stage.addEventListener('mouseleave', function () { tx = 0; ty = 0; });

  window.addEventListener('scroll', function () {
    var r = stage.getBoundingClientRect();
    tsy = -r.top * 0.04;
  }, { passive: true });

  function tick() {
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;
    sy += (tsy - sy) * 0.08;
    els.forEach(function (el) {
      var depth = parseFloat(el.dataset.parallax) || 0;
      var x = mx * depth * 28;
      var y = my * depth * 22 + sy * (depth >= 0 ? 1 : -1) * 14;
      el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
    });
    requestAnimationFrame(tick);
  }
  tick();
})();
/* Active nav re-add (kept after parallax block) */
(function () {
  var links = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!links.length) return;

  var sections = [];
  links.forEach(function (l) {
    var id = l.getAttribute('href').slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ link: l, sec: sec });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        sections.forEach(function (s) { s.link.style.color = ''; });
        var match = sections.find(function (s) { return s.sec === entry.target; });
        if (match) match.link.style.color = 'var(--p2l-wine)';
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(function (s) { io.observe(s.sec); });
})();
