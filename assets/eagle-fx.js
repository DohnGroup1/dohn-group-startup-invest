/* Dohn Group · eagle flight: the flag's eagle lifts off, turns white,
   and glides in an elegant arc from left to right, leaving the screen on the right.
   Plays once per visit, only if the flag is on screen, never with reduced motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var force = /[?&]eagle=1/.test(location.search), seen = false;
  try { seen = !!sessionStorage.getItem('dg-eagle'); } catch (e) {}
  if (seen && !force) return;

  var VB = { x: -70, y: 0, w: 717, h: 900 };   // flag svg viewBox
  var EAGLE = { x: 292, y: 444, w: 146 };       // eagle on the flag (svg units)
  var W0 = 150, H0 = 138;                       // fx element size (px)
  var DUR = 10000;
  var fx, body, dark, ink, flag;

  function T(x, y, s, r) {
    return 'translate(' + (x - W0 / 2).toFixed(1) + 'px,' + (y - H0 / 2).toFixed(1) + 'px) scale(' + s.toFixed(3) + ') rotate(' + r.toFixed(1) + 'deg)';
  }
  function bez(p0, p1, p2, p3, t) {
    var u = 1 - t;
    return [u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0],
            u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]];
  }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  function run() {
    if (!fx.animate) return;
    var r = flag.getBoundingClientRect();
    if (r.width < 40 || r.bottom < 0 || r.top > window.innerHeight) return;
    try { sessionStorage.setItem('dg-eagle', '1'); } catch (e) {}

    var sx = r.width / VB.w, sy = r.height / VB.h;
    var ex = r.left + (EAGLE.x - VB.x) * sx, ey = r.top + (EAGLE.y - VB.y) * sy;
    var s0 = (EAGLE.w * sx) / W0;

    var kf = [];
    kf.push({ offset: 0,    transform: T(ex, ey, s0, 0), opacity: 0 });
    kf.push({ offset: 0.06, transform: T(ex, ey, s0, 0), opacity: 1 });
    kf.push({ offset: 0.20, transform: T(ex - 6, ey - 14, s0 * 1.9, -3), opacity: 1 });   // grows out of the flag
    // glide: a calm left → right arc, rising over the flag, then out of the screen on the right
    var a0 = [ex - 6, ey - 14];
    var p1 = [r.left + r.width * 0.05, r.top + r.height * 0.06];
    var p2 = [r.left + r.width * 0.95, r.top + r.height * 0.14];
    var p3 = [window.innerWidth + 260, r.top + r.height * 0.34];
    var N = 70, prev = bez(a0, p1, p2, p3, 0);
    for (var i = 1; i <= N; i++) {
      var t = i / N, te = ease(t), p = bez(a0, p1, p2, p3, te);
      var ang = Math.atan2(p[1] - prev[1], p[0] - prev[0]) * 180 / Math.PI;
      var bank = Math.max(-16, Math.min(16, ang * 0.3));
      kf.push({ offset: 0.20 + 0.80 * t, transform: T(p[0], p[1], s0 * 1.9 + (1.6 - s0 * 1.9) * Math.min(1, t * 1.6), bank), opacity: 1 });
      prev = p;
    }

    fx.style.display = 'block';
    fx.animate(kf, { duration: DUR, easing: 'linear', fill: 'forwards' }).onfinish = function () { fx.style.display = 'none'; };
    dark.animate([{ opacity: 1 }, { opacity: 1, offset: 0.08 }, { opacity: 0, offset: 0.2 }, { opacity: 0 }], { duration: DUR, fill: 'forwards' });
    ink.animate([{ opacity: 0 }, { opacity: 0, offset: 0.08 }, { opacity: 1, offset: 0.2 }, { opacity: 1 }], { duration: DUR, fill: 'forwards' });
    // calm, elegant wingbeat: a few strong strokes on take-off, then gliding with soft beats
    body.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.68) scaleX(1.04)' }, { transform: 'scaleY(1)' }],
                 { duration: 700, iterations: 4, delay: 1800, easing: 'ease-in-out' });
    body.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.86) scaleX(1.02)' }, { transform: 'scaleY(1)' }],
                 { duration: 1300, iterations: 4, delay: 1800 + 2800, easing: 'ease-in-out' });
  }

  window.addEventListener('load', function () {
    fx = document.querySelector('.eagle-fx');
    flag = document.querySelector('svg.standard');
    if (!fx || !flag) return;
    body = fx.querySelector('.ef-body'); dark = fx.querySelector('.ef-dark'); ink = fx.querySelector('.ef-ink');
    setTimeout(run, 3000);
  });
})();
