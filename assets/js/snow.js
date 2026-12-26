// Temporary seasonal snow. Loaded only when site.snow.enabled is true (_config.yml).
(function () {
  var until = document.currentScript && document.currentScript.dataset.until;
  if (until && new Date() > new Date(until + "T23:59:59")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:21";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var w = 0, h = 0, flakes = [], raf = null, last = 0, resizeTimer;

  function makeFlake(y) {
    var r = 1 + Math.random() * 2; // 1–3px
    return {
      x: Math.random() * w,
      y: y === undefined ? Math.random() * h : y,
      r: r,
      a: 0.35 - (r - 1) * 0.115, // bigger flakes fainter: 0.35 → 0.12
      v: 20 + Math.random() * 30, // px per second
      phase: Math.random() * Math.PI * 2
    };
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(20, Math.min(80, Math.round((w * h) / 18000)));
    while (flakes.length < n) flakes.push(makeFlake());
    flakes.length = n;
  }

  function frame(now) {
    var dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v * dt;
      f.phase += dt;
      f.x += Math.sin(f.phase) * 12 * dt;
      if (f.y > h + f.r) flakes[i] = f = makeFlake(-f.r);
      if (f.x > w + f.r) f.x = -f.r;
      else if (f.x < -f.r) f.x = w + f.r;
      // Two-tone flake so it reads on any background, including browser
      // auto-dark modes: navy rim shows on light pages, white core on dark.
      ctx.fillStyle = "rgba(13,59,102," + f.a.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r + 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255," + Math.min(0.9, f.a * 2.5).toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }

  function start() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = null; }

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });
  window.addEventListener("beforeprint", function () { canvas.style.display = "none"; });
  window.addEventListener("afterprint", function () { canvas.style.display = ""; });

  resize();
  start();
})();
