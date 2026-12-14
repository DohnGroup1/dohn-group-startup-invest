/* Dohn Group · eagle flight: the flag's dark eagle grows into a white
   ink-brush eagle, rises, circles the flag and flies towards the viewer.
   Plays once per visit, only if the flag is on screen, never with reduced motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var seen = false;
  try { seen = !!sessionStorage.getItem('dg-eagle'); } catch (e) {}
  if (seen && !/[?&]eagle=1/.test(location.search)) return;

  var fx, body, dark, ink, flag;
  var VB = { x: -70, y: 0, w: 717, h: 900 };       // viewBox of the flag svg
  var EAGLE = { x: 292, y: 444, w: 146 };           // eagle on the flag (svg units)
  var W0 = 140, H0 = 129;                            // fx element size (px)
  var DUR = 12500;

  function T(x, y, s, r) {
    return 'translate(' + (x - W0 / 2).toFixed(1) + 'px,' + (y - H0 / 2).toFixed(1) + 'px) scale(' + s.toFixed(3) + ') rotate(' + r.toFixed(1) + 'deg)';
  }

  function run() {
    if (!fx.animate) return;
    var r = flag.getBoundingClientRect();
    if (r.width < 40 || r.bottom < 0 || r.top > window.innerHeight) return;
    try { sessionStorage.setItem('dg-eagle', '1'); } catch (e) {}

    var sx = r.width / VB.w, sy = r.height / VB.h;
    var ex = r.left + (EAGLE.x - VB.x) * sx, ey = r.top + (EAGLE.y - VB.y) * sy;
    var cx = r.left + r.width * 0.56, cy = r.top + r.height * 0.36;
    var s0 = (EAGLE.w * sx) / W0;
    var rx = Math.max(r.width * 0.62, 170), ry = Math.max(r.height * 0.3, 80);

    var kf = [];
    kf.push({ offset: 0, transform: T(ex, ey, s0, 0), opacity: 0, filter: 'blur(0px)' });
    kf.push({ offset: 0.05, transform: T(ex, ey, s0, 0), opacity: 1 });
    kf.push({ offset: 0.14, transform: T(ex, ey - 6, s0 * 1.5, 0), opacity: 1 });
    kf.push({ offset: 0.24, transform: T(ex + 10, ey - 40, s0 * 2.6, -4), opacity: 1 });
    kf.push({ offset: 0.32, transform: T(cx, cy - ry, 1.15, -8), opacity: 1 });
    var N = 64;
    for (var i = 1; i <= N; i++) {
      var t = i / N, a = -Math.PI / 2 + t * 2 * Math.PI;
      var depth = (Math.sin(a) + 1) / 2;                     // lower half of the loop = closer
      kf.push({
        offset: 0.32 + 0.42 * t,
        transform: T(cx + rx * Math.cos(a), cy + ry * Math.sin(a), 1.0 + 0.9 * depth, -Math.cos(a) * 12),
        opacity: 1
      });
    }
    var vx = window.innerWidth / 2, vy = window.innerHeight * 0.45;
    kf.push({ offset: 0.87, transform: T(vx, vy, 3.4, 0), opacity: 1, filter: 'blur(0px)' });
    kf.push({ offset: 1, transform: T(vx, vy, 13, 0), opacity: 0, filter: 'blur(8px)' });

    fx.style.display = 'block';
    var anim = fx.animate(kf, { duration: DUR, easing: 'linear', fill: 'forwards' });
    anim.onfinish = function () { fx.style.display = 'none'; };

    dark.animate([{ opacity: 1 }, { opacity: 1, offset: 0.08 }, { opacity: 0, offset: 0.2 }, { opacity: 0 }], { duration: DUR, fill: 'forwards' });
    ink.animate([{ opacity: 0 }, { opacity: 0, offset: 0.08 }, { opacity: 1, offset: 0.2 }, { opacity: 1 }], { duration: DUR, fill: 'forwards' });
    body.animate(
      [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.78) scaleX(1.04)' }, { transform: 'scaleY(1)' }],
      { duration: 820, iterations: 13, delay: 2400, easing: 'ease-in-out' }
    );
  }

  window.addEventListener('load', function () {
    fx = document.querySelector('.eagle-fx');
    flag = document.querySelector('svg.standard');
    if (!fx || !flag) return;
    body = fx.querySelector('.ef-body'); dark = fx.querySelector('.ef-dark'); ink = fx.querySelector('.ef-ink');
    setTimeout(run, 3200);
  });
})();
