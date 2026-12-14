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

  // Portfolio carousel: slow, steady drift (left → right), arrows + swipe
  var car = document.querySelector('.carousel');
  if (car) {
    var track = car.querySelector('.carousel-track');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SPEED = 0.014;           // px per ms (~14px/s)
    var resumeAt = 0, last = 0, pos = 0, setByUs = false;
    function half() { return track.scrollWidth / 2; }
    function step() { var c = track.querySelector('.pf'); return c ? c.getBoundingClientRect().width + 18 : 300; }
    function norm(p) { var h = half(); while (p < h * 0.25) p += h; while (p > h * 1.25) p -= h; return p; }
    pos = norm(half() / 2); car.scrollLeft = pos;
    function tick(t) {
      var dt = last ? Math.min(t - last, 50) : 16; last = t;
      if (!reduce && t > resumeAt) {
        pos = norm(pos - dt * SPEED);
        setByUs = true; car.scrollLeft = pos;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    car.addEventListener('scroll', function () {
      if (setByUs) { setByUs = false; return; }
      if (Math.abs(car.scrollLeft - pos) > 2) { pos = norm(car.scrollLeft); if (pos !== car.scrollLeft) car.scrollLeft = pos; }
    }, { passive: true });
    car.addEventListener('touchstart', function () { resumeAt = performance.now() + 5000; }, { passive: true });
    car.addEventListener('wheel', function () { resumeAt = performance.now() + 3000; }, { passive: true });
    document.querySelectorAll('.car-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        resumeAt = performance.now() + 4000;
        pos = norm(pos + Number(b.dataset.dir) * step());
        car.scrollTo({ left: pos, behavior: 'smooth' });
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

/* CTA with preset topic */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-topic]');if(!a)return;var sel=document.getElementById('f-type');if(sel){sel.value=a.getAttribute('data-topic');}});

/* hero background video: subtle, lighter on mobile, off for reduced motion / data saver */
(function(){
  var v=document.querySelector('.hero-bg video'); if(!v) return;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save=navigator.connection&&navigator.connection.saveData;
  if(rm||save) return;
  var mob=window.matchMedia&&matchMedia('(max-width: 860px)').matches;
  v.src=mob?v.getAttribute('data-src-m'):v.getAttribute('data-src-d');
  v.muted=true;
  var go=function(){var p=v.play();if(p&&p.catch)p.catch(function(){});};
  v.addEventListener('canplay',function(){v.classList.add('on');},{once:true});
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?go():v.pause();});},{threshold:0.05}).observe(v);
  } else go();
})();
