# Architecture & Package Usage Guide

This document details the application architecture, shared state management, CSS organization, and exact package usage across every section of **NOOLAM**.

---

## 1. Application Composition (`src/App.tsx`)

`src/App.tsx` wraps the entire application in `<CartProvider>` (`src/context/CartContext.tsx`) and composes the 8 visual sections in vertical scroll order:

1. `<Navbar />` — Fixed floating pill navigation bar with anchor links, wishlist/bag counters, and mobile drawer.
2. `<main>`:
   - `<HeroSection />` (`#home`)
   - `<SixMoodsSection />` (`#six-moods`)
   - `<TryTheLookSection />` (`#try-the-look`)
   - `<PickASilkSection />` (`#pick-a-silk`)
   - `<TheRailSection />` (`#the-rack`)
   - `<TenMusesSection />` (`#the-muse`)
   - `<FeelTheDrapeSection />` (`#feel-the-drape`)
   - `<SilkInMotionSection />` (`#silk-in-motion`)
   - `<BridalCollectionSection />` (`#bridal`)
   - `<ThreeSilksSection />` (`#the-weave`)
3. `<FooterSection />` — Floating crimson `NOOLAM` footer card.
4. `<MarqueeTicker />` — Fixed bottom marquee strip (visible from Hero through Bridal, auto-hidden when `#the-weave` enters view).

---

## 2. Shared State & Fly-to-Cart Engine (`src/context/CartContext.tsx`)

`CartContext` provides global shopping bag state (`cartItems`, `cartCount`, `cartIconRef`, `addToCartWithFlight`) consumed by `Navbar`, `TryTheLookSection`, `PickASilkSection`, `TheRailSection`, `TenMusesSection`, and `SilkInMotionSection`.

- **Parabolic Flight Animation:** When `addToCartWithFlight` is called with a `sourceEl` and `previewImage`/`previewColor`, it spawns a fixed-position preview tile at `sourceEl.getBoundingClientRect()` and animates it along an upward-curving arc (`gsap.timeline`) into `cartIconRef.current` in the `Navbar`, pulsing the shopping bag badge once committed.
- **Deduplication:** Repeating the same item ID increments `quantity` rather than duplicating entries.

---

## 3. Stylesheet Architecture (`src/assets/css/`)

All section-specific layout, responsive rules, typography, and CSS keyframe animations live in dedicated stylesheets under `src/assets/css/`, leaving `src/App.css` and `src/index.css` untouched:

- `HeroSection.css` (Navbar, Silk Curtain, Hero Showroom, Models Stage, Fixed Marquee)
- `SixMoodsSection.css` (Wavy Crimson Ribbon, 6-Card Jharokha Grid)
- `TryTheLookSection.css` (8-Model Runway, Split Hotspot Inspector, Curated Piece Panel)
- `PickASilkSection.css` (9-Card Color-Blocked Parabolic Arch Carousel)
- `TheRailSection.css` (Filter Pills, Wooden Hanger Rack, Spotlight Modal)
- `TenMusesSection.css` (3D Concave Cylinder Carousel, Curved SVG Marquee)
- `FeelTheDrapeSection.css` (3-Column Continuous Scroll & Center Video Showcase)
- `SilkInMotionSection.css` (7-Card Curved Video Reel Stage & Full-Screen Story Modal)
- `BridalCollectionSection.css` (7-Card Rainbow Arch Fan & Action Bar)
- `ThreeSilksFooter.css` (Canvas Weave Stage, 10 Swatches, Crimson Footer Card)

---

## 4. Package Usage Breakdown

### `gsap` (`^3.15.1`) & `@gsap/react` (`^2.1.2`)
- **Purpose:** Timeline choreography, scroll-triggered reveals (`ScrollTrigger`), scroll-scrubbed pinning, parabolic fly-to-cart motion, and 60fps canvas ticker/tweens.
- **Where Implemented:**
  - `src/components/hero/HeroSection.tsx` — `useGSAP` + `ScrollTrigger` pinned 4-beat timeline (`scrub: 0.85`, `end: '+=460%'`) controlling curtain lift, showroom aisle zoom, model walk-in keyframes, and chair-seating transitions.
  - `src/context/CartContext.tsx` — `gsap.timeline()` parabolic arc flight and target bag icon bounce.
  - `src/components/footer/weaveRibbonEngine.tsx` — `gsap.to()` tweens for ribbon reveal, slot shifting, braid spreading, weave pulse, and `gsap.ticker` for continuous `<canvas>` rendering.
  - `SixMoodsSection.tsx`, `TryTheLookSection.tsx`, `PickASilkSection.tsx`, `TheRailSection.tsx`, `TenMusesSection.tsx`, `FeelTheDrapeSection.tsx`, `SilkInMotionSection.tsx`, `BridalCollectionSection.tsx`, `ThreeSilksSection.tsx` — `useGSAP` + `ScrollTrigger` (`once: true`) for section header and card stagger entrances.

### `lucide-react` (`^1.80.0`)
- **Purpose:** Lightweight, consistent SVG icon components across interactive controls.
- **Where Implemented:**
  - `Navbar.tsx`: `ArrowRight`, `Heart`, `Menu`, `ShoppingBag`, `X`
  - `HeroSection.tsx`: `ArrowUpRight`, `ChevronDown`
  - `TryTheLookSection.tsx`: `ArrowLeft`, `Check`, `ChevronLeft`, `ChevronRight`, `Plus`, `ShoppingBag`
  - `PickASilkSection.tsx`: `Heart`, `Plus`
  - `TheRailSection.tsx`: `ChevronLeft`, `ChevronRight`, `Heart`, `X`
  - `TenMusesSection.tsx`: `ArrowUpRight`, `Plus`, `ShoppingBag`, `X`
  - `FeelTheDrapeSection.tsx`: `ArrowRight`
  - `SilkInMotionSection.tsx`: `ChevronLeft`, `ChevronRight`, `Heart`, `Pause`, `Volume2`, `VolumeX`, `X`
  - `BridalCollectionSection.tsx`: `ChevronLeft`, `ChevronRight`
  - `ThreeSilksSection.tsx`: `X`
  - `FooterSection.tsx`: `ArrowUp`

### `react` & `react-dom` (`^19.3.1`)
- **Purpose:** Component rendering, `useState` / `useRef` / `useMemo` / `useEffect` hooks, `CartContext` provider, `requestAnimationFrame` loops (`PickASilkSection`, `TenMusesSection`, `TheRailSection`), Web Audio API ambient synth (`SilkInMotionSection`), and HTML5 `<video>` controls.

### `framer-motion` (`^14.14.0`)
- **Status:** Installed in `package.json` dependencies; not currently imported in `src/` (all active animations are handled via GSAP, `requestAnimationFrame`, and CSS).
