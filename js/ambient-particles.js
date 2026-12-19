// PharmaDojo — Calm Ambient Micro-Particles (Snow / Starlight Drift)
// Ultra-lightweight, behind UI cards, pauses when hidden, respects prefers-reduced-motion.
(function () {
  const canvas = document.getElementById("ambient-particles");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.max(26, Math.min(62, Math.floor((width * height) / 28000)));
    if (particles.length !== targetCount) {
      particles = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.45,
        vy: 0.14 + Math.random() * 0.28,
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.16 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.005 + Math.random() * 0.01
      }));
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.classList.contains("dark");
    const rgb = isDark ? "226, 236, 255" : "120, 113, 108";
    const alphaScale = isDark ? 1 : 0.45;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!reducedMotion) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.08;
        p.phase += p.twinkle;
        if (p.y > height + 6) {
          p.y = -6;
          p.x = Math.random() * width;
        }
        if (p.x > width + 6) p.x = -6;
        if (p.x < -6) p.x = width + 6;
      }
      const pulse = 0.78 + 0.22 * Math.sin(p.phase * 1.4);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${(p.alpha * pulse * alphaScale).toFixed(3)})`;
      ctx.fill();
    }

    if (!reducedMotion && !document.hidden) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  function start() {
    if (rafId) cancelAnimationFrame(rafId);
    drawFrame();
  }

  window.addEventListener("resize", () => {
    resize();
    if (reducedMotion) drawFrame();
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reducedMotion) start();
  });

  resize();
  start();
})();
