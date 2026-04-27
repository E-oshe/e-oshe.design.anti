/* ============================================
   E-OSHE — GSAP ScrollTrigger Animations
   ============================================ */

function initAnimations() {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // ── Hero Animations (on page load) ──
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero__badge', { opacity: 0, y: -20, duration: 0.8, delay: 0.3 })
    .from('.hero__title .line', {
      opacity: 0, y: 60, clipPath: 'inset(100% 0 0 0)',
      duration: 1, stagger: 0.15
    }, '-=0.4')
    .from('.hero__subtitle', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
    .from('.hero__actions > *', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, '-=0.4')
    .from('.hero__scroll-indicator', { opacity: 0, duration: 0.6 }, '-=0.2');

  // ── Generic Reveal Animation ──
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  gsap.utils.toArray('.reveal-scale').forEach(el => {
    gsap.to(el, {
      opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // ── Staggered Card Reveals ──
  const cardGroups = document.querySelectorAll('.stagger-group');
  cardGroups.forEach(group => {
    const cards = Array.from(group.children);
    // Set initial hidden state
    gsap.set(cards, { opacity: 0, y: 50 });
    // Animate to visible on scroll
    ScrollTrigger.create({
      trigger: group,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out'
        });
      },
      once: true
    });
  });

  // ── Stat Counter Animation ──
  document.querySelectorAll('.stat__number[data-count]').forEach(stat => {
    const target = parseInt(stat.dataset.count, 10);
    const suffix = stat.dataset.suffix || '';
    gsap.fromTo(stat, { innerText: 0 }, {
      innerText: target, duration: 2, ease: 'power1.out', snap: { innerText: 1 },
      scrollTrigger: { trigger: stat, start: 'top 85%', toggleActions: 'play none none none' },
      onUpdate: function() {
        stat.textContent = Math.round(stat.innerText || 0) + suffix;
      }
    });
  });

  // ── Navbar background on scroll ──
  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      const nav = document.querySelector('.navbar');
      if (self.direction === 1 && window.scrollY > 80) {
        nav.classList.add('scrolled');
      } else if (window.scrollY <= 80) {
        nav.classList.remove('scrolled');
      }
    }
  });

  // ── Parallax subtle on sections ──
  gsap.utils.toArray('.parallax-bg').forEach(bg => {
    gsap.to(bg, {
      yPercent: -20, ease: 'none',
      scrollTrigger: { trigger: bg.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });
}

window.initAnimations = initAnimations;
