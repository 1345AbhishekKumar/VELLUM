# VELLUM | Skin Atelier

## Project Overview
- **Name**: VELLUM Skin Atelier
- **Goal**: A premium, high-conversion skincare/beauty brand landing page with editorial-quality design, rich animations, and luxury aesthetics
- **Theme**: "Where science meets the poetry of skin" - Luxury botanical skincare atelier

## Features

### Completed
- **Preloader** - Elegant brand reveal animation with VELLUM wordmark
- **Custom Cursor** - Dot + ring cursor with hover scaling effects (desktop only)
- **Fixed Navigation** - Glassmorphism blur on scroll, mobile hamburger menu
- **Hero Section** - Cinematic product-focused hero with floating gradient orbs, animated badges, and parallax elements
- **Brand Marquee** - Infinite horizontal scroll with brand values
- **Philosophy Section** - Split layout with overlapping images, parallax motion, and animated counters (47 botanicals, 6 continents, 12 years)
- **Ingredients Storytelling** - 4-card masonry grid with hover parallax on images, origin tags
- **Product Showcase** - 4-product grid with 3D tilt hover effect, quick view overlays, ratings
- **Transformation Section** - Dark theme with animated SVG metric rings (94%, 89%, 91%, 96%) + interactive before/after comparison slider
- **Testimonials Carousel** - Auto-rotating testimonial cards with dot navigation
- **Ritual Builder** - 3-step skincare routine with timeline layout, product recommendations, and bundle pricing (save 20%)
- **Science Section** - Split visual with animated data points (pH, nano-encapsulation, microbiome) + feature cards
- **Editorial Quote** - Dark section with Vogue quote and press logo strip
- **Newsletter CTA** - Email capture with API integration and success animation
- **Footer** - Multi-column links, social icons, brand tagline

### Animation System
- Scroll-triggered reveals (IntersectionObserver)
- Parallax scrolling on images
- Text reveal animations (fade, slide up, mask)
- Product card 3D tilt on hover
- Ingredient card image parallax on hover
- Magnetic button effects
- SVG ring progress animations
- Counter number animations
- Smooth scroll navigation
- Image lazy loading with fade-in

### Design System
- **Color Palette**: Warm neutrals (#FAF6F1 cream, #1A1714 dark, #C4956A accent gold)
- **Typography**: Playfair Display (display), Cormorant Garamond (accent/italic), Inter (body)
- **Fully responsive**: Desktop, tablet, and mobile optimized
- **Clean whitespace**: Editorial-grade spacing rhythm

## URLs
- **Sandbox**: https://3000-ispezziwma5sstbbqndgx-d0b9e1e2.sandbox.novita.ai

## API Endpoints
- `GET /` - Main landing page
- `GET /api/products` - Product data JSON
- `GET /api/newsletter` - Newsletter endpoint info
- `POST /api/newsletter` - Subscribe with `{ email }` body
- `GET /favicon.svg` - SVG favicon

## Tech Stack
- **Framework**: Hono (TypeScript)
- **Build**: Vite + @hono/vite-build
- **Styling**: Custom CSS with CSS custom properties, clamp() fluid typography
- **Animations**: Vanilla JS with IntersectionObserver, requestAnimationFrame
- **Fonts**: Google Fonts (Playfair Display, Cormorant Garamond, Inter)
- **Platform**: Cloudflare Pages

## Project Structure
```
webapp/
  src/
    index.tsx          # Hono app with all routes + full HTML
    renderer.tsx       # JSX renderer
  public/
    static/
      styles.css       # Complete design system (43KB)
      app.js           # Animation engine (14KB)
    favicon.svg        # Brand favicon
  ecosystem.config.cjs # PM2 config
  vite.config.ts       # Vite + Cloudflare Pages build
  wrangler.jsonc       # Cloudflare configuration
  package.json
```

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: Active (development)
- **Last Updated**: 2026-04-02
# VELLUM
