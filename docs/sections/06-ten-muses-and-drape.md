# Section 6 — Ten Muses & Feel the Drape

- **Reference Clip:** `src/assets/videos/section_videos/6-card-video-section.mp4`
- **Components:**
  - [`src/components/muses/TenMusesSection.tsx`](../../src/components/muses/TenMusesSection.tsx)
  - [`src/components/muses/FeelTheDrapeSection.tsx`](../../src/components/muses/FeelTheDrapeSection.tsx)
- **Data File:** [`src/data/muses.ts`](../../src/data/muses.ts)
- **Stylesheets:**
  - [`src/assets/css/TenMusesSection.css`](../../src/assets/css/TenMusesSection.css)
  - [`src/assets/css/FeelTheDrapeSection.css`](../../src/assets/css/FeelTheDrapeSection.css)

---

## Implemented UI & Interactive Features

### Part A — Ten Muses (`TenMusesSection.tsx`)
1. **3D Concave Cylinder Card Carousel**
   - Displays 10 dark-themed muse cards from `MUSE_CARDS` (`src/data/muses.ts`) in a 5-visible-slot curved 3D cylinder (`MUSE_CARD_SPACING = 258`, `rotateY = norm * -20`, concave `zDepth = (1 - absN) * -85`, `scale = 0.84 + absN² * 0.24`).
   - Driven by a `requestAnimationFrame` auto-scroll loop (`+0.55px/frame` on line 60), pausing on hover (`pausedRef`) and supporting pointer drag + horizontal mouse-wheel scrubbing.
   - Each card includes an expandable info overlay (`infoOpenId`) with weave details, INR price, and quick-add to bag (`CartContext.addToCartWithFlight`).

2. **Curved SVG `<textPath>` Marquee**
   - Continuously animates `startOffset` on `<SVGTextPathElement>` (`arcOffsetPct - 0.035` per frame) along a curved SVG arc beneath the 3D cylinder.

### Part B — Feel the Drape (`FeelTheDrapeSection.tsx`)
1. **3-Column Continuous Motion Showcase**
   - **Left Column (`LEFT_COLUMN_IMAGES`):** Continuous upward CSS marquee of editorial silk portraits (does not pause on hover).
   - **Center Video Player:** Rounded HTML5 `<video>` player (`6-card-video-section.mp4`) configured for continuous looping autoplay (`autoPlay`, `loop`, `playsInline`) with automatic unmuted playback (`muted = false` with pointerdown sound-unlock fallback if blocked by browser autoplay policy) and a **"Purchase this Collection"** CTA pill linking to `#the-rack`.
   - **Right Column (`RIGHT_COLUMN_IMAGES`):** Continuous downward CSS marquee of editorial silk portraits.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `TenMusesSection.tsx`, `FeelTheDrapeSection.tsx` | Scroll-triggered section entrances (`top 80%` / `top 78%`). |
| `@gsap/react` | `TenMusesSection.tsx`, `FeelTheDrapeSection.tsx` | `useGSAP(..., { scope: sectionRef })` hooks. |
| `lucide-react` | `TenMusesSection.tsx`, `FeelTheDrapeSection.tsx` | `ArrowUpRight`, `Plus`, `ShoppingBag`, `X` (`TenMusesSection`); `ArrowRight` (`FeelTheDrapeSection`). |
| `react` | Both components | `useEffect` (`rAF` 3D cylinder + `<textPath>` loop; HTML5 `<video>` audio/autoplay), `useRef`, `useState`. |
