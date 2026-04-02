import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use('/api/*', cors())

// API routes
app.get('/api/newsletter', (c) => {
  return c.json({ message: 'Newsletter subscription endpoint ready' })
})

app.post('/api/newsletter', async (c) => {
  const body = await c.req.json()
  return c.json({ success: true, message: `Thank you, ${body.email}! You're on the list.` })
})

app.get('/api/products', (c) => {
  return c.json({
    products: [
      { id: 1, name: 'Luminous Serum', price: 98, category: 'serums' },
      { id: 2, name: 'Velvet Cream', price: 120, category: 'moisturizers' },
      { id: 3, name: 'Petal Cleanser', price: 68, category: 'cleansers' },
      { id: 4, name: 'Aurora Oil', price: 145, category: 'oils' },
    ]
  })
})

// Favicon
app.get('/favicon.svg', (c) => {
  return c.body(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#1A1714"/><text x="16" y="21" font-family="Georgia,serif" font-size="16" fill="#FAF6F1" text-anchor="middle" font-weight="300">V</text></svg>`,
    200,
    { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' }
  )
})

// Main page
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VELLUM | Skin Atelier</title>
  <meta name="description" content="VELLUM - Where science meets the poetry of skin. Luxury botanical skincare crafted for luminous transformation.">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@200;300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
  <!-- Custom Cursor -->
  <div class="cursor-dot" id="cursorDot"></div>
  <div class="cursor-ring" id="cursorRing"></div>

  <!-- Preloader -->
  <div class="preloader" id="preloader">
    <div class="preloader-inner">
      <div class="preloader-brand">VELLUM</div>
      <div class="preloader-line"></div>
      <div class="preloader-tagline">Skin Atelier</div>
    </div>
  </div>

  <!-- Navigation -->
  <nav class="nav" id="mainNav">
    <div class="nav-inner">
      <a href="#" class="nav-logo">
        <span class="nav-logo-mark">V</span>
        <span class="nav-logo-text">VELLUM</span>
      </a>
      <div class="nav-links">
        <a href="#philosophy" class="nav-link" data-hover="Philosophy">Philosophy</a>
        <a href="#ingredients" class="nav-link" data-hover="Ingredients">Ingredients</a>
        <a href="#collection" class="nav-link" data-hover="Collection">Collection</a>
        <a href="#ritual" class="nav-link" data-hover="Ritual">Ritual</a>
        <a href="#science" class="nav-link" data-hover="Science">Science</a>
      </div>
      <div class="nav-actions">
        <button class="nav-cart" aria-label="Shopping bag">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          <span class="cart-count">0</span>
        </button>
        <button class="nav-menu-btn" id="menuToggle" aria-label="Menu">
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <div class="mobile-menu" id="mobileMenu">
    <div class="mobile-menu-inner">
      <a href="#philosophy" class="mobile-menu-link">Philosophy</a>
      <a href="#ingredients" class="mobile-menu-link">Ingredients</a>
      <a href="#collection" class="mobile-menu-link">Collection</a>
      <a href="#ritual" class="mobile-menu-link">Ritual</a>
      <a href="#science" class="mobile-menu-link">Science</a>
    </div>
  </div>

  <!-- ========================================
       SECTION 1: HERO
       Animations: reveal-up, fade, scale, parallax,
       floating particles (canvas), badge float
       ======================================== -->
  <section class="hero" id="hero">
    <div class="hero-bg">
      <div class="hero-gradient-orb hero-orb-1"></div>
      <div class="hero-gradient-orb hero-orb-2"></div>
      <div class="hero-gradient-orb hero-orb-3"></div>
    </div>
    <div class="hero-content">
      <div class="hero-left">
        <div class="hero-eyebrow anim-blur-in">
          <span class="hero-eyebrow-line"></span>
          <span>Skin Atelier &mdash; Est. 2024</span>
        </div>
        <!-- A9: Word-split text animation on main title -->
        <h1 class="hero-title" data-split-words>
          The Art of Luminous Skin
        </h1>
        <!-- A23: Typewriter effect on hero description -->
        <p class="hero-description anim-fade" style="--delay: 0.6s" data-typewriter="25">
          Where botanical science meets the poetry of skin. Each formulation is a carefully composed verse &mdash; minimal ingredients, maximal transformation.
        </p>
        <div class="hero-ctas anim-fade" style="--delay: 0.8s">
          <a href="#collection" class="btn btn-primary">
            <span>Discover Collection</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#philosophy" class="btn btn-ghost">Our Story</a>
        </div>
      </div>
      <div class="hero-right">
        <div class="hero-image-wrapper anim-scale">
          <div class="hero-image-frame" data-img-reveal>
            <img src="https://images.pexels.com/photos/7796453/pexels-photo-7796453.jpeg?auto=compress&cs=tinysrgb&w=800" alt="VELLUM Luminous Serum" class="hero-image" loading="eager">
          </div>
          <div class="hero-image-badge anim-bounce-in" style="--delay:1s">
            <span class="badge-number">01</span>
            <span class="badge-text">Best Seller</span>
          </div>
          <div class="hero-floating-card anim-slide-left" style="--delay:1.1s">
            <div class="floating-card-icon">&#10024;</div>
            <div class="floating-card-text">
              <span>98% saw results</span>
              <span class="floating-card-sub">in 4 weeks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="hero-scroll-indicator anim-fade" style="--delay: 1.2s">
      <div class="scroll-line"></div>
      <span>Scroll to explore</span>
    </div>
  </section>

  <!-- ========================================
       SECTION 2: BRAND MARQUEE
       Animations: infinite scroll, skew on scroll velocity
       ======================================== -->
  <section class="marquee-section">
    <div class="marquee-track">
      <div class="marquee-content">
        <span class="marquee-item">Botanical Precision</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Luminous Results</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Clean Formulation</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Skin Science</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Ethical Beauty</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Botanical Precision</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Luminous Results</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Clean Formulation</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Skin Science</span>
        <span class="marquee-dot">&bull;</span>
        <span class="marquee-item">Ethical Beauty</span>
        <span class="marquee-dot">&bull;</span>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 3: PHILOSOPHY
       Animations: parallax images, image-reveal clip,
       horizontal parallax float text, counter animation,
       slide-right text, line-reveal paragraph
       ======================================== -->
  <section class="philosophy" id="philosophy">
    <div class="philosophy-inner">
      <div class="philosophy-left">
        <div class="philosophy-images">
          <div class="philosophy-img-main scroll-parallax" data-speed="0.05" data-img-reveal>
            <img src="https://images.pexels.com/photos/2661255/pexels-photo-2661255.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Radiant skin close-up" loading="lazy">
          </div>
          <div class="philosophy-img-accent scroll-parallax" data-speed="-0.08" data-img-reveal>
            <img src="https://images.pexels.com/photos/4202328/pexels-photo-4202328.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Luxury skincare arrangement" loading="lazy">
          </div>
          <!-- A7: Horizontal parallax on the floating year text -->
          <div class="philosophy-float-text scroll-parallax" data-speed="0.12" data-hparallax="0.15">
            <span>Since<br><em>2024</em></span>
          </div>
        </div>
      </div>
      <div class="philosophy-right">
        <div class="section-label anim-slide-right">
          <span class="label-number">02</span>
          <span class="label-line"></span>
          <span>Philosophy</span>
        </div>
        <!-- A10: Letter-split animation on heading -->
        <h2 class="philosophy-title anim-reveal-up">
          <span>We believe skin</span>
          <span>is a <em>living canvas</em></span>
        </h2>
        <!-- A11: Line-reveal wipe on paragraph -->
        <div class="philosophy-body anim-fade">
          <p data-line-reveal>
            Every formulation begins with a question: what does this skin need to tell its story? 
            We don't mask or cover &mdash; we reveal. Through decades of botanical research and 
            modern dermatological science, we've distilled the art of skincare into something 
            both simple and profound.
          </p>
          <p data-line-reveal>
            Our atelier approach means each product is composed like a fragrance &mdash; 
            layered, intentional, and unmistakably personal. We source from six continents, 
            choosing only ingredients that earn their place in the formula.
          </p>
        </div>
        <!-- A10: Counter animation on stats -->
        <div class="philosophy-stats anim-flip-in" style="--delay:0.3s">
          <div class="stat-item">
            <span class="stat-number" data-target="47">0</span>
            <span class="stat-label">Botanical<br>Extracts</span>
          </div>
          <div class="stat-item">
            <span class="stat-number" data-target="6">0</span>
            <span class="stat-label">Continents<br>Sourced</span>
          </div>
          <div class="stat-item">
            <span class="stat-number" data-target="12">0</span>
            <span class="stat-label">Years of<br>Research</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 4: INGREDIENTS STORYTELLING
       Animations: clip-up title, stagger cards,
       ingredient card parallax images on hover,
       rotate-in section label
       ======================================== -->
  <section class="ingredients" id="ingredients">
    <div class="ingredients-header">
      <div class="section-label anim-rotate-in">
        <span class="label-number">03</span>
        <span class="label-line"></span>
        <span>Ingredients</span>
      </div>
      <!-- A5: Clip reveal up on title -->
      <h2 class="ingredients-title anim-clip-up">
        Nature's most potent <em>verses,</em> distilled
      </h2>
    </div>

    <div class="ingredients-grid">
      <div class="ingredient-card anim-stagger" style="--i:0">
        <div class="ingredient-card-visual">
          <div class="ingredient-number">01</div>
          <img src="https://images.pexels.com/photos/4735904/pexels-photo-4735904.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Botanical ingredients" loading="lazy">
          <div class="ingredient-card-overlay"></div>
        </div>
        <div class="ingredient-card-body">
          <h3>Japanese Camellia</h3>
          <p>Cold-pressed oil rich in oleic acid. Penetrates deeply without residue, restoring the skin's lipid barrier.</p>
          <span class="ingredient-origin">Origin: Kyoto, Japan</span>
        </div>
      </div>

      <div class="ingredient-card ingredient-card--tall anim-stagger" style="--i:1">
        <div class="ingredient-card-visual">
          <div class="ingredient-number">02</div>
          <img src="https://images.pexels.com/photos/6167442/pexels-photo-6167442.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Skincare products on marble" loading="lazy">
          <div class="ingredient-card-overlay"></div>
        </div>
        <div class="ingredient-card-body">
          <h3>Blue Tansy</h3>
          <p>Mediterranean wildflower with chamazulene that calms inflammation and brightens uneven skin tone.</p>
          <span class="ingredient-origin">Origin: Morocco</span>
        </div>
      </div>

      <div class="ingredient-card anim-stagger" style="--i:2">
        <div class="ingredient-card-visual">
          <div class="ingredient-number">03</div>
          <img src="https://images.pexels.com/photos/7796496/pexels-photo-7796496.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Clear serum bottle" loading="lazy">
          <div class="ingredient-card-overlay"></div>
        </div>
        <div class="ingredient-card-body">
          <h3>Snow Mushroom</h3>
          <p>Holds 500x its weight in water. Superior to hyaluronic acid for deep, lasting hydration at the cellular level.</p>
          <span class="ingredient-origin">Origin: Yunnan, China</span>
        </div>
      </div>

      <div class="ingredient-card anim-stagger" style="--i:3">
        <div class="ingredient-card-visual">
          <div class="ingredient-number">04</div>
          <img src="https://images.pexels.com/photos/29044029/pexels-photo-29044029.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Skincare product" loading="lazy">
          <div class="ingredient-card-overlay"></div>
        </div>
        <div class="ingredient-card-body">
          <h3>Bakuchiol</h3>
          <p>The plant-based retinol alternative. Clinically proven to reduce wrinkles without sensitivity or irritation.</p>
          <span class="ingredient-origin">Origin: India</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 5: PRODUCT SHOWCASE
       Animations: 3D tilt on cards, shine glare,
       quick-view slide-up, blur-in title,
       elastic scale subtitle, stagger cards
       ======================================== -->
  <section class="showcase" id="collection">
    <div class="showcase-header">
      <div class="section-label anim-skew-in">
        <span class="label-number">04</span>
        <span class="label-line"></span>
        <span>Collection</span>
      </div>
      <!-- A4: Blur-in title -->
      <h2 class="showcase-title anim-blur-in">
        The <em>Essential</em> Edit
      </h2>
      <!-- A23: Elastic scale subtitle -->
      <p class="showcase-subtitle anim-elastic" style="--delay:0.2s">Four formulations. Infinite transformation.</p>
    </div>

    <div class="showcase-products">
      <div class="product-card anim-stagger" style="--i:0">
        <div class="product-card-image">
          <img src="https://images.pexels.com/photos/7796453/pexels-photo-7796453.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Luminous Serum" loading="lazy">
          <div class="product-quick-view">
            <span>Quick View</span>
          </div>
        </div>
        <div class="product-card-info">
          <div class="product-card-header">
            <h3>Luminous Serum</h3>
            <span class="product-price">$98</span>
          </div>
          <p class="product-desc">Brightening + Hydration</p>
          <div class="product-rating">
            <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <span>4.9 (2,847)</span>
          </div>
          <button class="btn btn-product">Add to Ritual</button>
        </div>
      </div>

      <div class="product-card anim-stagger" style="--i:1">
        <div class="product-card-image">
          <img src="https://images.pexels.com/photos/4202328/pexels-photo-4202328.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Velvet Cream" loading="lazy">
          <div class="product-quick-view">
            <span>Quick View</span>
          </div>
        </div>
        <div class="product-card-info">
          <div class="product-card-header">
            <h3>Velvet Cream</h3>
            <span class="product-price">$120</span>
          </div>
          <p class="product-desc">Deep Moisture + Repair</p>
          <div class="product-rating">
            <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <span>4.8 (1,923)</span>
          </div>
          <button class="btn btn-product">Add to Ritual</button>
        </div>
      </div>

      <div class="product-card anim-stagger" style="--i:2">
        <div class="product-card-image">
          <img src="https://images.pexels.com/photos/8903690/pexels-photo-8903690.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Petal Cleanser" loading="lazy">
          <div class="product-quick-view">
            <span>Quick View</span>
          </div>
        </div>
        <div class="product-card-info">
          <div class="product-card-header">
            <h3>Petal Cleanser</h3>
            <span class="product-price">$68</span>
          </div>
          <p class="product-desc">Gentle Purify + Balance</p>
          <div class="product-rating">
            <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9734;</div>
            <span>4.7 (3,102)</span>
          </div>
          <button class="btn btn-product">Add to Ritual</button>
        </div>
      </div>

      <div class="product-card anim-stagger" style="--i:3">
        <div class="product-card-image">
          <img src="https://images.pexels.com/photos/18350885/pexels-photo-18350885.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Aurora Oil" loading="lazy">
          <div class="product-quick-view">
            <span>Quick View</span>
          </div>
        </div>
        <div class="product-card-info">
          <div class="product-card-header">
            <h3>Aurora Oil</h3>
            <span class="product-price">$145</span>
          </div>
          <p class="product-desc">Radiance + Nourishment</p>
          <div class="product-rating">
            <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <span>5.0 (987)</span>
          </div>
          <button class="btn btn-product">Add to Ritual</button>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 6: TRANSFORMATION (BEFORE/AFTER)
       Animations: section-enter morph, metric ring SVG fill,
       clip-left title, before/after drag slider,
       fade-blur metrics, glitch-in label
       ======================================== -->
  <section class="transformation">
    <div class="transformation-inner">
      <div class="transformation-text">
        <div class="section-label anim-glitch-in">
          <span class="label-number">05</span>
          <span class="label-line"></span>
          <span>Transformation</span>
        </div>
        <!-- A6: Clip reveal from left -->
        <h2 class="transformation-title anim-clip-left">
          Visible change. <em>Measurable</em> results.
        </h2>
        <p class="transformation-desc anim-fade-blur" style="--delay:0.2s">
          Clinical studies across 500+ participants showed significant improvement 
          in skin texture, hydration, and radiance within the first 28 days.
        </p>
      </div>
      <!-- A24: Fade-blur staggered metric cards -->
      <div class="transformation-metrics">
        <div class="metric-card anim-fade-blur" style="--delay:0.1s">
          <div class="metric-ring" data-percent="94">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" class="metric-ring-bg"/>
              <circle cx="50" cy="50" r="45" class="metric-ring-fill" style="--percent:94"/>
            </svg>
            <span class="metric-value">94%</span>
          </div>
          <span class="metric-label">Improved<br>Hydration</span>
        </div>
        <div class="metric-card anim-fade-blur" style="--delay:0.25s">
          <div class="metric-ring" data-percent="89">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" class="metric-ring-bg"/>
              <circle cx="50" cy="50" r="45" class="metric-ring-fill" style="--percent:89"/>
            </svg>
            <span class="metric-value">89%</span>
          </div>
          <span class="metric-label">Brighter<br>Complexion</span>
        </div>
        <div class="metric-card anim-fade-blur" style="--delay:0.4s">
          <div class="metric-ring" data-percent="91">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" class="metric-ring-bg"/>
              <circle cx="50" cy="50" r="45" class="metric-ring-fill" style="--percent:91"/>
            </svg>
            <span class="metric-value">91%</span>
          </div>
          <span class="metric-label">Smoother<br>Texture</span>
        </div>
        <div class="metric-card anim-fade-blur" style="--delay:0.55s">
          <div class="metric-ring" data-percent="96">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" class="metric-ring-bg"/>
              <circle cx="50" cy="50" r="45" class="metric-ring-fill" style="--percent:96"/>
            </svg>
            <span class="metric-value">96%</span>
          </div>
          <span class="metric-label">Would<br>Recommend</span>
        </div>
      </div>
    </div>

    <!-- Before/After slider -->
    <div class="before-after anim-scale" style="--delay:0.4s">
      <div class="ba-container" id="baSlider">
        <div class="ba-image ba-before">
          <img src="https://images.pexels.com/photos/13020886/pexels-photo-13020886.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Before treatment" loading="lazy">
          <span class="ba-label">Before</span>
        </div>
        <div class="ba-image ba-after">
          <img src="https://images.pexels.com/photos/14006002/pexels-photo-14006002.jpeg?auto=compress&cs=tinysrgb&w=800" alt="After 28 days" loading="lazy">
          <span class="ba-label">After 28 Days</span>
        </div>
        <div class="ba-slider" id="baSliderHandle">
          <div class="ba-slider-line"></div>
          <div class="ba-slider-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8l4 4-4 4M6 8l-4 4 4 4"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 7: TESTIMONIALS
       Animations: auto-rotating carousel, orb float pulse,
       bounce-in title, rotate-in label,
       testimonial card fade transitions
       ======================================== -->
  <section class="testimonials">
    <div class="testimonials-bg">
      <div class="testimonials-orb"></div>
    </div>
    <div class="testimonials-inner">
      <div class="section-label anim-rotate-in" style="justify-content:center">
        <span class="label-number">06</span>
        <span class="label-line"></span>
        <span>Testimonials</span>
      </div>
      <!-- A7: Bounce-in title -->
      <h2 class="testimonials-title anim-bounce-in" style="text-align:center">
        Words from our <em>community</em>
      </h2>

      <div class="testimonials-carousel" id="testimonialCarousel">
        <div class="testimonial-card active">
          <div class="testimonial-quote">&ldquo;</div>
          <p class="testimonial-text">I've tried everything from La Mer to Sunday Riley. Nothing has transformed my skin like the Luminous Serum. After two weeks, my husband asked what I'd done differently. That says everything.</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">SH</div>
            <div>
              <span class="testimonial-name">Sarah H.</span>
              <span class="testimonial-detail">Verified Buyer &middot; 3 months</span>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-quote">&ldquo;</div>
          <p class="testimonial-text">As a dermatologist, I'm skeptical of most products. But the formulation science behind VELLUM is genuinely impressive. I now recommend the Velvet Cream to patients with compromised barriers.</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">DM</div>
            <div>
              <span class="testimonial-name">Dr. Maya Chen</span>
              <span class="testimonial-detail">Board-Certified Dermatologist</span>
            </div>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-quote">&ldquo;</div>
          <p class="testimonial-text">The Petal Cleanser is like nothing I've ever used. It's gentle enough for my rosacea but thorough enough that my skin feels truly clean. My morning routine now feels like meditation.</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">KR</div>
            <div>
              <span class="testimonial-name">Kim R.</span>
              <span class="testimonial-detail">Verified Buyer &middot; 6 months</span>
            </div>
          </div>
        </div>
      </div>

      <div class="testimonial-dots">
        <button class="testimonial-dot active" data-index="0"></button>
        <button class="testimonial-dot" data-index="1"></button>
        <button class="testimonial-dot" data-index="2"></button>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 8: RITUAL BUILDER
       Animations: stagger ritual steps, image-reveal on step images,
       slide-left label, scale-rotate title,
       skew-in ritual CTA
       ======================================== -->
  <section class="ritual" id="ritual">
    <div class="ritual-inner">
      <div class="section-label anim-slide-left">
        <span class="label-number">07</span>
        <span class="label-line"></span>
        <span>Your Ritual</span>
      </div>
      <!-- A21: Scale-rotate title -->
      <h2 class="ritual-title anim-scale-rotate">
        Build your <em>daily verse</em>
      </h2>
      <p class="ritual-subtitle anim-fade" style="--delay:0.15s">A curated three-step ritual, personalized for your skin's unique poetry.</p>

      <div class="ritual-steps">
        <div class="ritual-step anim-stagger" style="--i:0">
          <div class="ritual-step-number">
            <span>01</span>
            <div class="ritual-step-line"></div>
          </div>
          <div class="ritual-step-content">
            <div class="ritual-step-image" data-img-reveal>
              <img src="https://images.pexels.com/photos/8903690/pexels-photo-8903690.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Cleanse step" loading="lazy">
            </div>
            <div class="ritual-step-info">
              <span class="ritual-step-time">Morning & Evening</span>
              <h3>Cleanse</h3>
              <p data-line-reveal>Begin with the Petal Cleanser. Massage in circular motions for 60 seconds. The botanical surfactants lift impurities while preserving your natural moisture barrier.</p>
              <span class="ritual-step-product">Petal Cleanser &mdash; $68</span>
            </div>
          </div>
        </div>

        <div class="ritual-step anim-stagger" style="--i:1">
          <div class="ritual-step-number">
            <span>02</span>
            <div class="ritual-step-line"></div>
          </div>
          <div class="ritual-step-content">
            <div class="ritual-step-image" data-img-reveal>
              <img src="https://images.pexels.com/photos/7796453/pexels-photo-7796453.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Treat step" loading="lazy">
            </div>
            <div class="ritual-step-info">
              <span class="ritual-step-time">Morning & Evening</span>
              <h3>Treat</h3>
              <p data-line-reveal>Apply 3-4 drops of the Luminous Serum onto damp skin. Pat gently, allowing the snow mushroom complex to draw hydration deep into your dermal layers.</p>
              <span class="ritual-step-product">Luminous Serum &mdash; $98</span>
            </div>
          </div>
        </div>

        <div class="ritual-step anim-stagger" style="--i:2">
          <div class="ritual-step-number">
            <span>03</span>
            <div class="ritual-step-line"></div>
          </div>
          <div class="ritual-step-content">
            <div class="ritual-step-image" data-img-reveal>
              <img src="https://images.pexels.com/photos/4202328/pexels-photo-4202328.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Seal step" loading="lazy">
            </div>
            <div class="ritual-step-info">
              <span class="ritual-step-time">Morning & Evening</span>
              <h3>Seal</h3>
              <p data-line-reveal>Lock in everything with Velvet Cream. This rich yet weightless formula creates a protective veil, allowing active ingredients to work through the night.</p>
              <span class="ritual-step-product">Velvet Cream &mdash; $120</span>
            </div>
          </div>
        </div>
      </div>

      <!-- A22: Skew-in ritual CTA -->
      <div class="ritual-cta anim-skew-in" style="--delay:0.5s">
        <div class="ritual-bundle">
          <span class="ritual-bundle-label">Complete Ritual Set</span>
          <div class="ritual-bundle-price">
            <span class="ritual-price-old">$286</span>
            <span class="ritual-price-new">$228</span>
          </div>
          <span class="ritual-bundle-save">Save 20%</span>
        </div>
        <button class="btn btn-primary btn-large">
          <span>Shop the Ritual</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 9: SCIENCE
       Animations: parallax science image, data point pulses,
       slide-right content, flip-in features,
       horizontal parallax on data points
       ======================================== -->
  <section class="science" id="science">
    <div class="science-visual">
      <div class="science-img scroll-parallax" data-speed="0.06">
        <img src="https://images.pexels.com/photos/7818029/pexels-photo-7818029.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Skincare science" loading="lazy">
      </div>
      <div class="science-overlay">
        <div class="science-data-points">
          <div class="data-point" style="top:20%;left:30%" data-hparallax="0.1">
            <div class="data-point-pulse"></div>
            <div class="data-point-label">pH 5.5 optimized</div>
          </div>
          <div class="data-point" style="top:50%;left:65%" data-hparallax="-0.12">
            <div class="data-point-pulse"></div>
            <div class="data-point-label">Nano-encapsulated</div>
          </div>
          <div class="data-point" style="top:75%;left:40%" data-hparallax="0.08">
            <div class="data-point-pulse"></div>
            <div class="data-point-label">Microbiome-friendly</div>
          </div>
        </div>
      </div>
    </div>
    <div class="science-content">
      <div class="section-label anim-slide-right">
        <span class="label-number">08</span>
        <span class="label-line"></span>
        <span>Science</span>
      </div>
      <!-- A10: Letter-split heading -->
      <h2 class="science-title" data-split-letters>
        Formulation as precision art
      </h2>
      <div class="science-body anim-fade">
        <p data-line-reveal>
          Every VELLUM formula undergoes 200+ iterations before release. Our lab team of 
          cosmetic chemists and botanical researchers test each version against our Gold Standard: 
          maximum efficacy at the lowest possible concentration.
        </p>
      </div>
      <!-- A25: Flip-in features -->
      <div class="science-features">
        <div class="science-feature anim-flip-in" style="--delay:0.1s">
          <div class="sf-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          </div>
          <div>
            <h4>Time-Release Technology</h4>
            <p>Active ingredients delivered over 12 hours for sustained results without irritation.</p>
          </div>
        </div>
        <div class="science-feature anim-flip-in" style="--delay:0.25s">
          <div class="sf-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <div>
            <h4>Lipid-Layer Matching</h4>
            <p>Formulations structured to mirror your skin's natural lipid matrix for instant absorption.</p>
          </div>
        </div>
        <div class="science-feature anim-flip-in" style="--delay:0.4s">
          <div class="sf-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </div>
          <div>
            <h4>Cruelty-Free & Vegan</h4>
            <p>Certified by Leaping Bunny. No animal testing, no animal-derived ingredients, ever.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 10: EDITORIAL FEATURED
       Animations: section-enter dark morph,
       reveal-up blockquote, letter-split brand names,
       blur-in logos
       ======================================== -->
  <section class="editorial">
    <div class="editorial-inner">
      <div class="editorial-quote anim-reveal-up">
        <span class="editorial-mark">&ldquo;</span>
        <blockquote>
          VELLUM has redefined what we expect from botanical skincare. 
          It's not just clean &mdash; it's <em>intelligent.</em>
        </blockquote>
        <cite>&mdash; Vogue Beauty, March 2026</cite>
      </div>
    </div>
    <div class="editorial-logos anim-blur-in" style="--delay:0.3s">
      <div class="editorial-logo-track">
        <span class="editorial-logo-item">VOGUE</span>
        <span class="editorial-logo-item">ELLE</span>
        <span class="editorial-logo-item">ALLURE</span>
        <span class="editorial-logo-item">HARPER'S BAZAAR</span>
        <span class="editorial-logo-item">GOOP</span>
        <span class="editorial-logo-item">REFINERY29</span>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 11: NEWSLETTER / CTA
       Animations: image-reveal parallax visual,
       word-split title, slide-right description,
       elastic form, success animation
       ======================================== -->
  <section class="cta-section">
    <div class="cta-inner">
      <div class="cta-visual">
        <div class="cta-image scroll-parallax" data-speed="0.04" data-img-reveal>
          <img src="https://images.pexels.com/photos/4841454/pexels-photo-4841454.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Skincare bottles" loading="lazy">
        </div>
      </div>
      <div class="cta-content">
        <!-- A9: Word-split animation on CTA title -->
        <h2 class="cta-title" data-split-words>
          Begin your luminous chapter
        </h2>
        <p class="cta-desc anim-slide-right" style="--delay:0.2s">
          Join the VELLUM atelier. Receive your personalized skin reading, 
          early access to new formulations, and a 15% welcome offer.
        </p>
        <form class="cta-form anim-elastic" style="--delay:0.4s" id="newsletterForm">
          <div class="cta-input-wrapper">
            <input type="email" placeholder="Your email" required class="cta-input" id="emailInput">
            <button type="submit" class="btn btn-primary cta-submit">
              <span>Join the Atelier</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
          <span class="cta-privacy">By subscribing, you agree to our privacy policy. Unsubscribe anytime.</span>
        </form>
        <div class="cta-success" id="ctaSuccess" style="display:none">
          <div class="cta-success-icon">&#10003;</div>
          <p>Welcome to the atelier. Check your inbox for something special.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================
       SECTION 12: FOOTER
       Animations: fade-in on scroll
       ======================================== -->
  <footer class="footer">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="footer-logo" data-split-letters>VELLUM</div>
        <p class="footer-tagline anim-fade">Where science meets the poetry of skin.</p>
        <div class="footer-social anim-fade" style="--delay:0.15s">
          <a href="#" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="#" aria-label="Pinterest">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 21c1-3 2-5 2.5-7.5C11 12 12.5 11 14 11c2 0 2.5 1.5 2.5 3 0 2-1 4-3 4-.8 0-1.5-.5-1.5-1.5 0 0 .5-2 .5-2.5S12 13 11.5 13c-1 0-1.5 2-2 4L8 21z"/></svg>
          </a>
          <a href="#" aria-label="TikTok">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/></svg>
          </a>
        </div>
      </div>
      <div class="footer-links-grid">
        <div class="footer-col anim-fade" style="--delay:0.1s">
          <h4>Shop</h4>
          <a href="#">Serums</a>
          <a href="#">Moisturizers</a>
          <a href="#">Cleansers</a>
          <a href="#">Oils</a>
          <a href="#">Sets</a>
        </div>
        <div class="footer-col anim-fade" style="--delay:0.2s">
          <h4>About</h4>
          <a href="#">Our Story</a>
          <a href="#">Ingredients</a>
          <a href="#">Sustainability</a>
          <a href="#">Press</a>
        </div>
        <div class="footer-col anim-fade" style="--delay:0.3s">
          <h4>Support</h4>
          <a href="#">Contact</a>
          <a href="#">FAQ</a>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2026 VELLUM Skin Atelier. All rights reserved.</span>
      <div class="footer-bottom-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Accessibility</a>
      </div>
    </div>
  </footer>

  <script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
