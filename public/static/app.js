/* ============================================
   VELLUM SKIN ATELIER — Animation Engine
   Premium Scroll-Driven Interactions
   ============================================ */

(function() {
  'use strict';

  // ── PRELOADER ──
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
      initAnimations();
    }, 1800);
  });

  // ── CUSTOM CURSOR ──
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  if (window.matchMedia('(hover: hover)').matches && cursorDot && cursorRing) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const interactives = document.querySelectorAll('a, button, .product-card, .ingredient-card');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }

  // ── NAVIGATION ──
  const nav = document.getElementById('mainNav');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('.mobile-menu-link').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── SCROLL ANIMATIONS (Intersection Observer) ──
  function initAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Counter animation for stat numbers
          if (entry.target.classList.contains('philosophy-stats') || 
              entry.target.closest('.philosophy-stats')) {
            animateCounters();
          }
          
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animElements = document.querySelectorAll(
      '.anim-reveal, .anim-reveal-up, .anim-fade, .anim-scale, .anim-stagger'
    );
    animElements.forEach(el => observer.observe(el));

    // Parallax observer (separate for performance)
    initParallax();
    initBeforeAfter();
    initTestimonials();
    initNewsletterForm();
    initSmoothScroll();
    initMetricRings();
  }

  // ── PARALLAX SCROLLING ──
  function initParallax() {
    const parallaxElements = document.querySelectorAll('.scroll-parallax');
    
    if (parallaxElements.length === 0) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.speed) || 0.05;
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (inView) {
          const yPos = (rect.top - window.innerHeight / 2) * speed;
          el.style.transform = `translateY(${yPos}px)`;
        }
      });
      
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // ── COUNTER ANIMATION ──
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      function updateCounter() {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }
      updateCounter();
    });
  }

  // ── METRIC RINGS (SVG circle animation) ──
  function initMetricRings() {
    const rings = document.querySelectorAll('.metric-ring-fill');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // The CSS handles the animation via transition
          // Just trigger by re-setting the property
          entry.target.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(0.16, 1, 0.3, 1)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    rings.forEach(ring => observer.observe(ring));
  }

  // ── BEFORE / AFTER SLIDER ──
  function initBeforeAfter() {
    const container = document.getElementById('baSlider');
    const handle = document.getElementById('baSliderHandle');
    
    if (!container || !handle) return;

    const beforeImage = container.querySelector('.ba-before');
    let isDragging = false;

    function updateSlider(x) {
      const rect = container.getBoundingClientRect();
      let percentage = ((x - rect.left) / rect.width) * 100;
      percentage = Math.max(5, Math.min(95, percentage));
      
      beforeImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
      handle.style.left = percentage + '%';
    }

    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSlider(e.clientX);
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        e.preventDefault();
        updateSlider(e.clientX);
      }
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch support
    container.addEventListener('touchstart', (e) => {
      isDragging = true;
      updateSlider(e.touches[0].clientX);
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
      if (isDragging) {
        updateSlider(e.touches[0].clientX);
      }
    }, { passive: true });

    container.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // ── TESTIMONIAL CAROUSEL ──
  function initTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dot');
    let current = 0;
    let autoplayInterval;

    function showTestimonial(index) {
      cards.forEach(c => c.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      cards[index].classList.add('active');
      dots[index].classList.add('active');
      current = index;
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        showTestimonial(parseInt(dot.dataset.index));
        resetAutoplay();
      });
    });

    function autoplay() {
      autoplayInterval = setInterval(() => {
        const next = (current + 1) % cards.length;
        showTestimonial(next);
      }, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayInterval);
      autoplay();
    }

    autoplay();
  }

  // ── NEWSLETTER FORM ──
  function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const success = document.getElementById('ctaSuccess');
    
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('emailInput').value;
      
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        
        if (res.ok) {
          form.style.display = 'none';
          success.style.display = 'block';
          success.style.opacity = '0';
          success.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            success.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            success.style.opacity = '1';
            success.style.transform = 'none';
          });
        }
      } catch (err) {
        // Fallback: still show success for demo
        form.style.display = 'none';
        success.style.display = 'block';
      }
    });
  }

  // ── SMOOTH SCROLL ──
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // ── IMAGE LAZY LOADING WITH FADE ──
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.8s ease';
    
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
    }
  });

  // ── PRODUCT CARD TILT (3D hover effect) ──
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      });

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
      });
    });
  }

  // ── INGREDIENT CARD PARALLAX IMAGES ──
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.ingredient-card').forEach(card => {
      const img = card.querySelector('.ingredient-card-visual img');
      
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        if (img) {
          img.style.transform = `scale(1.08) translate(${(x - 0.5) * -10}px, ${(y - 0.5) * -10}px)`;
        }
      });
      
      card.addEventListener('mouseleave', () => {
        if (img) {
          img.style.transform = '';
        }
      });
    });
  }

  // ── MAGNETIC BUTTON EFFECT ──
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.btn-primary, .btn-product').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      });

      btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'none';
      });
    });
  }

  // ── SECTION DIVIDER ANIMATION ──
  // Subtle color shift on marquee when scrolling
  const marqueeSection = document.querySelector('.marquee-section');
  if (marqueeSection) {
    window.addEventListener('scroll', () => {
      const rect = marqueeSection.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      marqueeSection.style.opacity = 0.4 + progress * 0.6;
    }, { passive: true });
  }

  // ── NAV LINK ACTIVE STATE ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.style.opacity = '0.6';
      if (link.getAttribute('href') === '#' + current) {
        link.style.opacity = '1';
      }
    });
  }, { passive: true });

})();
