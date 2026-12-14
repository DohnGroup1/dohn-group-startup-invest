(function () {
  // Respect reduced motion for the waving flag
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('svg.standard').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Logo fallback: show the company name if a logo fails to load
  document.querySelectorAll('.pf-logo img').forEach(function (img) {
    function fail() { img.parentElement.classList.add('broken'); }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  });

  // Portfolio carousel: slow auto-drift (left → right), arrows + swipe
  var car = document.querySelector('.carousel');
  if (car) {
    var track = car.querySelector('.carousel-track');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var paused = false, resumeAt = 0, last = 0;
    function half() { return track.scrollWidth / 2; }
    function step() { var c = track.querySelector('.pf'); return c ? c.getBoundingClientRect().width + 18 : 300; }
    function wrap() {
      var h = half();
      if (car.scrollLeft <= 2) car.scrollLeft += h;
      else if (car.scrollLeft >= h * 1.5) car.scrollLeft -= h;
    }
    car.scrollLeft = half() / 2;
    function tick(t) {
      var dt = last ? Math.min(t - last, 50) : 16; last = t;
      if (!reduce && !paused && t > resumeAt) { car.scrollLeft -= dt * 0.009; wrap(); }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    car.addEventListener('mouseenter', function () { paused = true; });
    car.addEventListener('mouseleave', function () { paused = false; });
    car.addEventListener('touchstart', function () { resumeAt = performance.now() + 6000; }, { passive: true });
    car.addEventListener('scroll', function () { wrap(); }, { passive: true });
    car.addEventListener('focusin', function () { paused = true; });
    car.addEventListener('focusout', function () { paused = false; });
    document.querySelectorAll('.car-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        resumeAt = performance.now() + 6000;
        car.scrollBy({ left: Number(b.dataset.dir) * step(), behavior: 'smooth' });
      });
    });
  }

  // Inquiry form
  var form = document.getElementById('inquiry');
  if (!form) return;
  var started = Date.now();
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('button[type="submit"]');

  function say(msg, cls) { status.textContent = msg; status.className = 'form-status' + (cls ? ' ' + cls : ''); }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var data = Object.fromEntries(new FormData(form).entries());
    data.consent = !!form.consent.checked;
    data.elapsed = Date.now() - started;
    btn.disabled = true;
    say(window.DG_T ? DG_T('msg.sending') : 'Sending…');
    fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; });
    }).then(function (res) {
      if (res.ok) {
        form.reset();
        say(window.DG_T ? DG_T('msg.ok') : 'Thank you. Your message has arrived, and I will get back to you personally.', 'ok');
      } else {
        say((window.DG_LANG && window.DG_LANG !== 'en') ? DG_T('msg.err') : (res.j.error || 'Something went wrong. Please email alex@dohngroup.com.'), 'err');
      }
    }).catch(function () {
      say(window.DG_T ? DG_T('msg.err') : 'Network error. Please email alex@dohngroup.com.', 'err');
    }).finally(function () { btn.disabled = false; });
  });
})();
