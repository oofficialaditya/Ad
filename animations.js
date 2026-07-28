/* ==========================================================================
   ANIMATIONS.JS - GSAP & SCROLLTRIGGER EFFECTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP is available
  if (typeof gsap === 'undefined') return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero Reveal Animation
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });

  heroTl.from('.hero-top-row .pill-btn', {
    y: -30,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
  })
  .from('.hero-character-box', {
    scale: 0.8,
    opacity: 0,
    duration: 1.2,
    ease: 'back.out(1.4)'
  }, '-=0.4')
  .from('.hero-huge-title', {
    y: 50,
    opacity: 0,
    duration: 1,
  }, '-=0.8')
  .from('.hero-side-left, .hero-side-right', {
    y: 30,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
  }, '-=0.6')
  .from('.software-tools-banner', {
    opacity: 0,
    duration: 0.8,
  }, '-=0.4');

  // Mouse Parallax Effect on Hero Character & Radial Glow
  const heroStage = document.querySelector('.hero-center-stage');
  const character = document.querySelector('.hero-character-box');
  const glow = document.querySelector('.hero-glow-bg');

  if (heroStage && character) {
    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

      gsap.to(character, {
        x: x * 20,
        y: y * 20,
        rotationY: x * 8,
        rotationX: -y * 8,
        duration: 0.6,
        ease: 'power2.out',
      });

      if (glow) {
        gsap.to(glow, {
          x: x * 35,
          y: y * 35,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    });

    heroStage.addEventListener('mouseleave', () => {
      gsap.to(character, {
        x: 0,
        y: 0,
        rotationY: 0,
        rotationX: 0,
        duration: 1,
        ease: 'power2.out',
      });
      if (glow) {
        gsap.to(glow, {
          x: 0,
          y: 0,
          duration: 1,
          ease: 'power2.out',
        });
      }
    });
  }

  // ScrollTrigger Section Animations
  if (typeof ScrollTrigger !== 'undefined') {
    // Section Header Fade In
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.from(header, {
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
        },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      });
    });

    // Service Cards Reveal Stagger
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Portfolio Cards Stagger
    gsap.from('.portfolio-card', {
      scrollTrigger: {
        trigger: '.portfolio-grid',
        start: 'top 80%',
      },
      y: 60,
      opacity: 0,
      stagger: 0.12,
      duration: 0.9,
      ease: 'power3.out',
    });

    // Stats Counter Number Roll-up
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card) => {
      const numEl = card.querySelector('.stat-number');
      if (!numEl) return;

      const targetNum = parseInt(numEl.getAttribute('data-target') || '100', 10);
      const suffix = numEl.getAttribute('data-suffix') || '';

      ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: targetNum,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              numEl.textContent = Math.floor(this.targets()[0].val) + suffix;
            },
          });
        },
      });
    });

    // Skills Animated Progress Bars
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item) => {
      const fill = item.querySelector('.skill-bar-fill');
      const targetPercent = item.getAttribute('data-percent') || '85%';

      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        onEnter: () => {
          if (fill) fill.style.width = targetPercent;
        },
      });
    });
  }

  // Service Card Radial Mouse Spotlight
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});
