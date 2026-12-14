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
  var W0 = 170, H0 = 142;                       // fx element size (px)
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
    // natural wingbeat: fast downstroke, slower upstroke, then glides
    var near = fx.querySelector('.wing-near'), far = fx.querySelector('.wing-far');
    function flapFrames(cycles) {
      var k = [], t0 = 0, total = 0, i, c;
      for (i = 0; i < cycles.length; i++) total += cycles[i].d;
      for (i = 0; i < cycles.length; i++) {
        c = cycles[i];
        if (c.glide) {
          k.push({ offset: t0 / total, transform: 'scaleY(' + c.g + ')' });
          k.push({ offset: (t0 + c.d) / total, transform: 'scaleY(' + c.g + ')' });
        } else {
          k.push({ offset: t0 / total, transform: 'scaleY(1)', easing: 'cubic-bezier(.5,0,.9,.6)' });
          k.push({ offset: (t0 + c.d * 0.38) / total, transform: 'scaleY(' + c.down + ')', easing: 'cubic-bezier(.2,.5,.4,1)' });
          k.push({ offset: (t0 + c.d) / total, transform: 'scaleY(1)' });
        }
        t0 += c.d;
      }
      return { k: k, total: total };
    }
    var plan = [
      { d: 1700, glide: true, g: 0.9 },
      { d: 620, down: -0.72 }, { d: 620, down: -0.72 }, { d: 660, down: -0.68 }, { d: 700, down: -0.62 },
      { d: 900, glide: true, g: 0.28 },
      { d: 900, down: -0.5 }, { d: 950, down: -0.45 },
      { d: 3000, glide: true, g: 0.22 }
    ];
    var f1 = flapFrames(plan);
    near.animate(f1.k, { duration: f1.total, fill: 'forwards' });
    far.animate(f1.k, { duration: f1.total, delay: 60, fill: 'forwards' });
    // the body rises a little on every downstroke
    var bob = [], tt = 0, tot = f1.total;
    plan.forEach(function (c) {
      bob.push({ offset: tt / tot, transform: 'translateY(0px)' });
      if (!c.glide) bob.push({ offset: (tt + c.d * 0.45) / tot, transform: 'translateY(-5px)' });
      tt += c.d;
    });
    bob.push({ offset: 1, transform: 'translateY(0px)' });
    body.animate(bob, { duration: tot, fill: 'forwards', easing: 'ease-in-out' });
  }

  window.addEventListener('load', function () {
    fx = document.querySelector('.eagle-fx');
    flag = document.querySelector('svg.standard');
    if (!fx || !flag) return;
    body = fx.querySelector('.ef-body'); dark = fx.querySelector('.ef-dark'); ink = fx.querySelector('.ef-ink');
    setTimeout(run, 3000);
  });
})();
