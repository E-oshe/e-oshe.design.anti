/* ============================================
   E-OSHE — Main Application Entry Point
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Initialize Three.js Particle Scene ──
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas && typeof ParticleScene !== 'undefined') {
    try {
      new ParticleScene(heroCanvas);
    } catch (e) {
      console.warn('Three.js particle scene failed to initialize:', e);
    }
  }

  // ── Initialize Navigation ──
  if (typeof initNavigation === 'function') {
    initNavigation();
  }

  // ── Initialize GSAP Animations ──
  if (typeof initAnimations === 'function') {
    initAnimations();
  }

  // ── Contact Form Handler ──
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const origText = btn.textContent;
      btn.textContent = 'Message Sent! ✓';
      btn.style.pointerEvents = 'none';
      setTimeout(() => {
        btn.textContent = origText;
        btn.style.pointerEvents = '';
        form.reset();
      }, 3000);
    });
  }

  // ── Year in Footer ──
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  console.log('%c E-OSHE Portfolio Loaded ', 'background: linear-gradient(135deg, #00d4ff, #a855f7); color: #0a0a0f; padding: 8px 16px; border-radius: 4px; font-weight: bold;');
});
