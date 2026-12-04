# Section 1 — Global Chrome & Hero Showcase

- **Reference Clip:** `src/assets/videos/section_videos/1-hero-section.mp4`
- **Components:**
  - [`src/components/hero/Navbar.tsx`](../../src/components/hero/Navbar.tsx)
  - [`src/components/hero/HeroSection.tsx`](../../src/components/hero/HeroSection.tsx)
  - [`src/components/hero/MarqueeTicker.tsx`](../../src/components/hero/MarqueeTicker.tsx)
- **Stylesheet:** [`src/assets/css/HeroSection.css`](../../src/assets/css/HeroSection.css)

---

## Implemented UI & Interactive Features

1. **Floating Pill Navbar (`Navbar.tsx`)**
   - Custom inline SVG `LotusCrest` emblem + `NOOLAM / KANCHIPURAM SILKS` wordmark.
   - 7 section anchor links (`Home`, `Try the Look`, `Pick a Silk`, `The Rack`, `The Muse`, `Bridal`, `The Weave`) with active gold pill state.
   - Wishlist icon, live `ShoppingBag` button (wired to `cartIconRef` and `cartCount` from `CartContext`), `"Visit the Store"` CTA pill, and responsive mobile drawer toggle.

2. **4-Beat Scroll-Scrubbed Hero Experience (`HeroSection.tsx`)**
   - **Initial Curtain (`hero-banners.jpg`):** Full-bleed silk curtain with gold hem and animated `"Scroll to unveil"` cue.
   - **Beat 1 (Curtain Lift → Hero Copy):** Curtain lifts upward with curved bottom radius (`borderBottomLeftRadius` / `borderBottomRightRadius: 50% 24%`), revealing `hero-showroom.png`, headline **"Woven for the Divine."**, subtitle, and `"Try the Look"` / `"Browse the Rack"` CTAs.
   - **Beat 2 (Aisle Walk-Through):** Scales `hero-showroom.png` (`scale: 1.85`, `transformOrigin: '54% 46%'`) down the central boutique aisle while displaying `"01 · THE LOOM — Woven by hand, thread by thread."`.
   - **Beat 3 (Models Walk In):** `red-saree-model.png` and `green-saree-model.png` enter from `-44vw` and `+44vw` using keyframed stride steps and inward lean alongside `"03 · THE DRAPE — Made to move with you."`.
   - **Beat 4 (Chair Seating):** Showroom zooms to `scale: 2.55` (`'54% 48%'`), and both models settle downward onto the left and right lounge chairs (`scaleY: 0.86`, `rotateY: ±14deg`, `clipPath: 'inset(0% 0% 10% 0%)'`) with `"04 · THE HERITAGE — An heirloom from the first fold."`.

3. **Fixed Bottom Marquee (`MarqueeTicker.tsx`)**
   - Continuous horizontal CSS marquee highlighting `WOVEN IN KANCHIPURAM`, `TRY THE LOOK`, `PURE ZARI`, `THE RACK`, and `BRIDAL`.
   - Fixed to the bottom of the viewport from Hero through `The Bridal Collection`, automatically sliding down/hiding (`is-hidden`) once `#the-weave` enters view.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `HeroSection.tsx` | Pinned scroll-scrubbed 4-beat timeline (`scrub: 0.85`, `end: '+=460%'`), navbar reveal/hide callbacks, and keyframed model walk-in/seating transforms. |
| `@gsap/react` | `HeroSection.tsx` | `useGSAP(..., { scope: sectionRef })` for automatic GSAP/ScrollTrigger lifecycle cleanup. |
| `lucide-react` | `Navbar.tsx`, `HeroSection.tsx` | `ArrowRight`, `Heart`, `Menu`, `ShoppingBag`, `X` in `Navbar`; `ArrowUpRight`, `ChevronDown` in `HeroSection`. |
| `react` | All 3 files | `useRef`, `useState` (active nav link, mobile menu), and `useEffect` (scroll listener in `MarqueeTicker`). |
