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
    say('Sending…');
    fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; });
    }).then(function (res) {
      if (res.ok) {
        form.reset();
        say('Thank you. Your message has arrived, and I will get back to you personally.', 'ok');
      } else {
        say(res.j.error || 'Something went wrong. Please email alex@dohngroup.com.', 'err');
      }
    }).catch(function () {
      say('Network error. Please email alex@dohngroup.com.', 'err');
    }).finally(function () { btn.disabled = false; });
  });
})();
