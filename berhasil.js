// ===========================
//   OSIS SMK — BERHASIL.JS
// ===========================

(function () {
  "use strict";

  // ── Load data from sessionStorage ─────────────────
  const data = JSON.parse(sessionStorage.getItem("osisPendaftar") || "{}");

  function set(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val || "—";
  }

  // Populate fields
  set("d-nama",    data.nama);
  set("d-kelas",   data.kelas);
  set("d-jurusan", data.jurusan);
  set("d-kontak",  data.kontak);
  set("d-gender",  data.gender);
  set("d-waktu",   data.waktu);

  // Generate registration ID
  const regId = "OSIS-" + Date.now().toString(36).toUpperCase().slice(-6);
  set("regId", regId);

  // ── Particle Canvas ───────────────────────────────
  const canvas = document.getElementById("particles");
  const ctx    = canvas.getContext("2d");

  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function rand(min, max) { return Math.random() * (max - min) + min; }

  const COLORS = [
    "rgba(34,197,94,",
    "rgba(244,162,37,",
    "rgba(255,255,255,"
  ];

  function createParticle() {
    return {
      x: rand(0, W),
      y: rand(0, H),
      r: rand(1, 3),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.6, -0.2),
      alpha: rand(0.2, 0.7),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      life: rand(80, 200),
      age: 0
    };
  }

  for (let i = 0; i < 60; i++) particles.push(createParticle());

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(function (p, i) {
      p.x  += p.vx;
      p.y  += p.vy;
      p.age++;

      const progress = p.age / p.life;
      const a = p.alpha * (1 - progress);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + a + ")";
      ctx.fill();

      if (p.age >= p.life || p.y < -10) {
        particles[i] = createParticle();
        particles[i].y = H + 5;
      }
    });

    requestAnimationFrame(drawParticles);
  }

  drawParticles();

  // ── Confetti burst on load ────────────────────────
  setTimeout(function () {
    confettiBurst(W / 2, H * 0.25);
  }, 2200);

  function confettiBurst(cx, cy) {
    for (let i = 0; i < 40; i++) {
      const angle  = (i / 40) * Math.PI * 2;
      const speed  = rand(3, 9);
      const color  = ["#22c55e", "#f4a225", "#e63946", "#ffffff"][Math.floor(rand(0, 4))];
      const size   = rand(4, 9);

      let cx2 = cx, cy2 = cy;
      let vx  = Math.cos(angle) * speed;
      let vy  = Math.sin(angle) * speed - rand(2, 5);
      let life = 0;
      let maxLife = rand(50, 90);

      (function tick() {
        if (life >= maxLife) return;
        life++;
        cx2 += vx;
        cy2 += vy;
        vy  += 0.2; // gravity

        const a = 1 - life / maxLife;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle   = color;
        ctx.fillRect(cx2 - size / 2, cy2 - size / 2, size, size * 0.6);
        ctx.restore();

        requestAnimationFrame(tick);
      })();
    }
  }

})();