/* ============================================
   AuthFlow — Particles Background Animation
   particles.js
   ============================================ */

(function() {
  'use strict';

  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles = [], animId;

  /* ---- Resize ---- */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  /* ---- Particle class ---- */
  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x   = Math.random() * W;
      this.y   = initial ? Math.random() * H : H + 10;
      this.r   = Math.random() * 1.8 + 0.4;
      this.spd = Math.random() * 0.4 + 0.15;
      this.vx  = (Math.random() - 0.5) * 0.3;
      this.vy  = -this.spd;
      this.op  = Math.random() * 0.5 + 0.1;
      this.hue = Math.random() > 0.7 ? 270 : (Math.random() > 0.5 ? 250 : 285);
      this.sat = 70 + Math.random() * 30;
      this.lum = 65 + Math.random() * 20;
      this.blink = Math.random() > 0.8;
      this.blinkSpeed = (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1);
      this.blinkDir = 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Blink
      if (this.blink) {
        this.op += this.blinkSpeed * this.blinkDir;
        if (this.op > 0.65 || this.op < 0.05) this.blinkDir *= -1;
      }

      // Reset when off screen
      if (this.y < -10 || this.x < -10 || this.x > W + 10) this.reset();
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, ${this.sat}%, ${this.lum}%, ${this.op})`;
      ctx.fill();
    }
  }

  /* ---- Connection lines ---- */
  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.07;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  /* ---- Init ---- */
  function init() {
    resize();
    particles = [];
    const count = Math.min(Math.floor((W * H) / 12000), 100);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  /* ---- Loop ---- */
  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(loop);
  }

  /* ---- Start ---- */
  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    init();
    loop();
  });

  init();
  loop();

})();