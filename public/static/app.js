/* ============================================
   VELLUM SKIN ATELIER — Animation Engine v2.0
   20+ Premium Scroll-Driven Animations
   ============================================ */

(function() {
  'use strict';

  /* ╔══════════════════════════════════════════╗
     ║  1. PRELOADER — Cinematic Brand Reveal   ║
     ╚══════════════════════════════════════════╝ */
  const preloader = document.getElementById('preloader');
  const preloaderBrand = document.querySelector('.preloader-brand');

  // Split preloader brand text into individual letter spans
  if (preloaderBrand) {
    const text = preloaderBrand.textContent;
    preloaderBrand.innerHTML = text.split('').map((ch, i) =>
      `<span class="preloader-char" style="--ci:${i}">${ch}</span>`
    ).join('');
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
      // Slight delay so DOM paints before we start observing
      requestAnimationFrame(() => {
        requestAnimationFrame(initAllAnimations);
      });
    }, 2200);
  });

  /* ╔══════════════════════════════════════════╗
     ║  2. CUSTOM CURSOR — Fluid Dot + Ring     ║
     ╚══════════════════════════════════════════╝ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  const isDesktop = window.matchMedia('(hover: hover)').matches;

  if (isDesktop && cursorDot && cursorRing) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    (function animateCursor() {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateCursor);
    })();

    document.querySelectorAll('a, button, .product-card, .ingredient-card, input').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }

  /* ╔══════════════════════════════════════════╗
     ║  3. NAVIGATION — Scroll Morph            ║
     ╚══════════════════════════════════════════╝ */
  const nav = document.getElementById('mainNav');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  let lastScrollY = 0;
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    // Glass morph on scroll
    nav.classList.toggle('scrolled', sy > 50);
    // Auto-hide on scroll down, show on scroll up
    if (sy > 300) {
      nav.style.transform = sy > lastScrollY ? 'translateY(-100%)' : 'translateY(0)';
      nav.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1), background 0.5s, backdrop-filter 0.5s, padding 0.4s';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    lastScrollY = sy;
  }, { passive: true });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.mobile-menu-link').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ╔══════════════════════════════════════════════╗
     ║  MASTER INIT — All Animation Systems         ║
     ╚══════════════════════════════════════════════╝ */
  function initAllAnimations() {
    initScrollRevealEngine();
    initTextSplitAnimations();
    initParallaxEngine();
    initHorizontalScrollParallax();
    initSectionTransitions();
    initImageRevealClip();
    initCounterAnimation();
    initMetricRings();
    initBeforeAfter();
    initTestimonials();
    initNewsletterForm();
    initSmoothScroll();
    initProductCardEffects();
    initIngredientCardEffects();
    initMagneticButtons();
    initMarqueeScrollSpeed();
    initNavActiveState();
    initScrollProgressBar();
    initFloatingParticles();
    initTypewriterEffect();
  }

  /* ╔══════════════════════════════════════════════════╗
     ║  4. SCROLL REVEAL ENGINE — Core Observer System  ║
     ╚══════════════════════════════════════════════════╝ */
  function initScrollRevealEngine() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -80px 0px', threshold: 0.08 });

    document.querySelectorAll(
      '.anim-reveal, .anim-reveal-up, .anim-fade, .anim-scale, .anim-stagger, ' +
      '.anim-slide-left, .anim-slide-right, .anim-rotate-in, .anim-blur-in, ' +
      '.anim-clip-up, .anim-clip-left, .anim-bounce-in, .anim-glitch-in, ' +
      '.anim-scale-rotate, .anim-skew-in, .anim-elastic, .anim-fade-blur, .anim-flip-in'
    ).forEach(el => observer.observe(el));
  }

  /* ╔══════════════════════════════════════════════════════╗
     ║  5. TEXT SPLIT ANIMATIONS — Letter & Word Reveals    ║
     ╚══════════════════════════════════════════════════════╝ */
  function initTextSplitAnimations() {
    // Split words animation for headings with [data-split-words]
    document.querySelectorAll('[data-split-words]').forEach(el => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((word, i) =>
        `<span class="split-word" style="--wi:${i}"><span class="split-word-inner">${word}</span></span>`
      ).join(' ');
      el.classList.add('split-words-ready');
    });

    // Split letters animation for elements with [data-split-letters]
    document.querySelectorAll('[data-split-letters]').forEach(el => {
      const text = el.textContent.trim();
      el.innerHTML = text.split('').map((ch, i) =>
        ch === ' ' ? ' ' : `<span class="split-letter" style="--li:${i}">${ch}</span>`
      ).join('');
      el.classList.add('split-letters-ready');
    });

    // Observe split elements
    const splitObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('split-animate');
          splitObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

    document.querySelectorAll('.split-words-ready, .split-letters-ready').forEach(el => {
      splitObserver.observe(el);
    });

    // Line-by-line reveal for paragraphs with [data-line-reveal]
    document.querySelectorAll('[data-line-reveal]').forEach(el => {
      el.classList.add('line-reveal-ready');
    });

    const lineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('line-reveal-animate');
          lineObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -30px 0px', threshold: 0.1 });

    document.querySelectorAll('.line-reveal-ready').forEach(el => lineObserver.observe(el));
  }

  /* ╔══════════════════════════════════════════════════╗
     ║  6. PARALLAX ENGINE — Depth-Based Scroll Motion  ║
     ╚══════════════════════════════════════════════════╝ */
  function initParallaxEngine() {
    const parallaxElements = document.querySelectorAll('.scroll-parallax');
    if (!parallaxElements.length) return;

    let ticking = false;
    function update() {
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.speed) || 0.05;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const yPos = (rect.top - window.innerHeight / 2) * speed;
          el.style.transform = `translate3d(0, ${yPos}px, 0)`;
        }
      });
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  /* ╔═══════════════════════════════════════════════════════╗
     ║  7. HORIZONTAL PARALLAX — Opposing Direction Layers   ║
     ╚═══════════════════════════════════════════════════════╝ */
  function initHorizontalScrollParallax() {
    const hParallax = document.querySelectorAll('[data-hparallax]');
    if (!hParallax.length) return;

    let ticking = false;
    function update() {
      const scrollY = window.scrollY;
      hParallax.forEach(el => {
        const speed = parseFloat(el.dataset.hparallax) || 0.1;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
          const xPos = (progress - 0.5) * 200 * speed;
          el.style.transform = `translate3d(${xPos}px, 0, 0)`;
        }
      });
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  /* ╔══════════════════════════════════════════════════════════╗
     ║  8. SECTION TRANSITIONS — Scroll-Linked Section Morphs  ║
     ╚══════════════════════════════════════════════════════════╝ */
  function initSectionTransitions() {
    // Each section fades/scales subtly as it enters viewport
    const allSections = document.querySelectorAll('section');

    const sectionObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const ratio = entry.intersectionRatio;
        const el = entry.target;

        if (entry.isIntersecting) {
          el.style.opacity = Math.min(1, ratio * 2 + 0.3);
          el.style.filter = `blur(${Math.max(0, (1 - ratio * 2) * 3)}px)`;
        }
      });
    }, { threshold: Array.from({ length: 20 }, (_, i) => i / 20) });

    allSections.forEach(section => {
      // Only sections that opted-in with data attribute or all of them
      if (!section.classList.contains('hero') && !section.classList.contains('marquee-section')) {
        section.style.transition = 'opacity 0.1s, filter 0.1s';
        sectionObs.observe(section);
      }
    });

    // Scale-up effect for dark sections
    const darkSections = document.querySelectorAll('.transformation, .editorial');
    const darkObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-entered');
        }
      });
    }, { threshold: 0.15 });
    darkSections.forEach(s => darkObs.observe(s));
  }

  /* ╔══════════════════════════════════════════════════╗
     ║  9. IMAGE REVEAL CLIP — Cinematic Wipe Reveals   ║
     ╚══════════════════════════════════════════════════╝ */
  function initImageRevealClip() {
    const revealImages = document.querySelectorAll('[data-img-reveal]');

    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('img-revealed');
          imgObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealImages.forEach(el => {
      el.classList.add('img-reveal-ready');
      imgObserver.observe(el);
    });

    // Also apply to philosophy and CTA images automatically
    document.querySelectorAll('.philosophy-img-main, .philosophy-img-accent, .cta-image, .ritual-step-image').forEach(el => {
      if (!el.hasAttribute('data-img-reveal')) {
        el.classList.add('img-reveal-ready');
        imgObserver.observe(el);
      }
    });
  }

  /* ╔══════════════════════════════════════════════╗
     ║  10. COUNTER ANIMATION — Eased Number Count  ║
     ╚══════════════════════════════════════════════╝ */
  let countersAnimated = false;
  function initCounterAnimation() {
    const statsSection = document.querySelector('.philosophy-stats');
    if (!statsSection) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    obs.observe(statsSection);
  }

  function animateCounters() {
    document.querySelectorAll('.stat-number[data-target]').forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = 2200;
      const startTime = performance.now();

      function easeOutExpo(t) {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      }

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutExpo(progress);
        counter.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  /* ╔════════════════════════════════════════════════╗
     ║  11. METRIC RINGS — Animated SVG Circles       ║
     ╚════════════════════════════════════════════════╝ */
  function initMetricRings() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.16, 1, 0.3, 1)';
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.metric-ring-fill').forEach(ring => obs.observe(ring));
  }

  /* ╔══════════════════════════════════════════════╗
     ║  12. BEFORE / AFTER SLIDER — Drag Reveal     ║
     ╚══════════════════════════════════════════════╝ */
  function initBeforeAfter() {
    const container = document.getElementById('baSlider');
    const handle = document.getElementById('baSliderHandle');
    if (!container || !handle) return;

    const beforeImage = container.querySelector('.ba-before');
    let isDragging = false;

    function updateSlider(x) {
      const rect = container.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      beforeImage.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = pct + '%';
    }

    container.addEventListener('mousedown', e => { isDragging = true; updateSlider(e.clientX); });
    document.addEventListener('mousemove', e => { if (isDragging) { e.preventDefault(); updateSlider(e.clientX); } });
    document.addEventListener('mouseup', () => isDragging = false);
    container.addEventListener('touchstart', e => { isDragging = true; updateSlider(e.touches[0].clientX); }, { passive: true });
    container.addEventListener('touchmove', e => { if (isDragging) updateSlider(e.touches[0].clientX); }, { passive: true });
    container.addEventListener('touchend', () => isDragging = false);
  }

  /* ╔══════════════════════════════════════════════╗
     ║  13. TESTIMONIAL CAROUSEL — Auto-Rotating    ║
     ╚══════════════════════════════════════════════╝ */
  function initTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dot');
    if (!cards.length) return;
    let current = 0;
    let interval;

    function show(i) {
      cards.forEach(c => c.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      cards[i].classList.add('active');
      dots[i].classList.add('active');
      current = i;
    }

    dots.forEach(d => d.addEventListener('click', () => {
      show(parseInt(d.dataset.index));
      clearInterval(interval); autoplay();
    }));

    function autoplay() { interval = setInterval(() => show((current + 1) % cards.length), 5000); }
    autoplay();
  }

  /* ╔══════════════════════════════════════════════╗
     ║  14. NEWSLETTER FORM — Submit Animation      ║
     ╚══════════════════════════════════════════════╝ */
  function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const success = document.getElementById('ctaSuccess');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('emailInput').value;
      try {
        await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
      } catch (_) {}

      form.style.opacity = '0';
      form.style.transform = 'translateY(-10px)';
      form.style.transition = 'opacity 0.4s, transform 0.4s';
      setTimeout(() => {
        form.style.display = 'none';
        success.style.display = 'block';
        success.style.opacity = '0';
        success.style.transform = 'scale(0.95) translateY(10px)';
        requestAnimationFrame(() => {
          success.style.transition = 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)';
          success.style.opacity = '1';
          success.style.transform = 'none';
        });
      }, 400);
    });
  }

  /* ╔══════════════════════════════════════════════╗
     ║  15. SMOOTH SCROLL — Anchor Navigation       ║
     ╚══════════════════════════════════════════════╝ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
        }
      });
    });
  }

  /* ╔══════════════════════════════════════════════════════╗
     ║  16. PRODUCT CARD EFFECTS — 3D Tilt + Shine Glare   ║
     ╚══════════════════════════════════════════════════════╝ */
  function initProductCardEffects() {
    if (!isDesktop) return;

    document.querySelectorAll('.product-card').forEach(card => {
      // Create shine overlay
      const shine = document.createElement('div');
      shine.className = 'product-shine';
      card.querySelector('.product-card-image')?.appendChild(shine);

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotX = (y - cy) / 18;
        const rotY = (cx - x) / 18;

        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;

        // Move shine
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        shine.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.25) 0%, transparent 60%)`;
        shine.style.opacity = '1';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
        shine.style.opacity = '0';
      });
      card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
    });
  }

  /* ╔════════════════════════════════════════════════════╗
     ║  17. INGREDIENT CARD — Parallax Image Movement     ║
     ╚════════════════════════════════════════════════════╝ */
  function initIngredientCardEffects() {
    if (!isDesktop) return;

    document.querySelectorAll('.ingredient-card').forEach(card => {
      const img = card.querySelector('.ingredient-card-visual img');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        if (img) {
          img.style.transform = `scale(1.08) translate(${(x - 0.5) * -12}px, ${(y - 0.5) * -12}px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        if (img) img.style.transform = '';
      });
    });
  }

  /* ╔══════════════════════════════════════════════╗
     ║  18. MAGNETIC BUTTONS — Cursor-Follow Effect ║
     ╚══════════════════════════════════════════════╝ */
  function initMagneticButtons() {
    if (!isDesktop) return;

    document.querySelectorAll('.btn-primary, .btn-ghost, .btn-product').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'all 0.5s cubic-bezier(0.16,1,0.3,1)';
      });
      btn.addEventListener('mouseenter', () => { btn.style.transition = 'none'; });
    });
  }

  /* ╔══════════════════════════════════════════════════════╗
     ║  19. MARQUEE SCROLL SPEED — Velocity-Linked Skew    ║
     ╚══════════════════════════════════════════════════════╝ */
  function initMarqueeScrollSpeed() {
    const marquee = document.querySelector('.marquee-content');
    const marqueeSection = document.querySelector('.marquee-section');
    if (!marquee || !marqueeSection) return;

    let currentSkew = 0;
    let targetSkew = 0;
    let prevScrollY = window.scrollY;

    function updateMarquee() {
      const delta = window.scrollY - prevScrollY;
      prevScrollY = window.scrollY;
      targetSkew = Math.max(-8, Math.min(8, delta * 0.5));
      currentSkew += (targetSkew - currentSkew) * 0.1;
      marquee.style.transform = `translateX(var(--marquee-x, 0)) skewX(${currentSkew}deg)`;

      // Opacity fade
      const rect = marqueeSection.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      marqueeSection.style.opacity = 0.3 + progress * 0.7;

      requestAnimationFrame(updateMarquee);
    }

    updateMarquee();
  }

  /* ╔══════════════════════════════════════════════╗
     ║  20. NAV ACTIVE STATE — Section Tracking     ║
     ╚══════════════════════════════════════════════╝ */
  function initNavActiveState() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = section.id;
        }
      });
      navLinks.forEach(link => {
        link.style.opacity = link.getAttribute('href') === '#' + current ? '1' : '0.5';
      });
    }, { passive: true });
  }

  /* ╔══════════════════════════════════════════════════╗
     ║  21. SCROLL PROGRESS BAR — Top Page Indicator    ║
     ╚══════════════════════════════════════════════════╝ */
  function initScrollProgressBar() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = window.scrollY / scrollHeight;
      bar.style.transform = `scaleX(${progress})`;
    }, { passive: true });
  }

  /* ╔══════════════════════════════════════════════════════╗
     ║  22. FLOATING PARTICLES — Ambient Background Motion  ║
     ╚══════════════════════════════════════════════════════╝ */
  function initFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-particles';
    canvas.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0.4;';
    hero.querySelector('.hero-bg')?.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let w, h;
    const particles = [];
    const COUNT = 30;

    function resize() {
      w = canvas.width = hero.offsetWidth;
      h = canvas.height = hero.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.2,
        alpha: Math.random() * 0.5 + 0.1
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196,149,106,${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  /* ╔═══════════════════════════════════════════════════════╗
     ║  23. TYPEWRITER EFFECT — For hero description text    ║
     ╚═══════════════════════════════════════════════════════╝ */
  function initTypewriterEffect() {
    document.querySelectorAll('[data-typewriter]').forEach(el => {
      const text = el.textContent;
      el.textContent = '';
      el.style.opacity = '1';

      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            let i = 0;
            const speed = parseInt(el.dataset.typewriter) || 30;
            function type() {
              if (i < text.length) {
                el.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
              }
            }
            type();
            obs.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      obs.observe(el);
    });
  }

  /* ╔══════════════════════════════════════════════════╗
     ║  LAZY IMAGE FADE-IN — On Load Transition         ║
     ╚══════════════════════════════════════════════════╝ */
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1)';
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.addEventListener('load', () => { img.style.opacity = '1'; });
    }
  });

})();
