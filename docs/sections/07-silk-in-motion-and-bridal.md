# Section 7 — Silk, in Motion & The Bridal Collection

- **Reference Clip:** `src/assets/videos/section_videos/7-card-music-section.mp4`
- **Components:**
  - [`src/components/reels/SilkInMotionSection.tsx`](../../src/components/reels/SilkInMotionSection.tsx)
  - [`src/components/bridal/BridalCollectionSection.tsx`](../../src/components/bridal/BridalCollectionSection.tsx)
- **Data Files:**
  - [`src/data/reels.ts`](../../src/data/reels.ts)
  - [`src/data/bridal.ts`](../../src/data/bridal.ts)
- **Stylesheets:**
  - [`src/assets/css/SilkInMotionSection.css`](../../src/assets/css/SilkInMotionSection.css)
  - [`src/assets/css/BridalCollectionSection.css`](../../src/assets/css/BridalCollectionSection.css)

---

## Implemented UI & Interactive Features

### Part A — Silk, in Motion (`SilkInMotionSection.tsx`)
1. **7-Card Full-Width Curved Video Reel Stage**
   - Displays 7 visible vertical reel cards (`REEL_STORIES`, 9 total stories in `src/data/reels.ts`) centered on `centerIdx` (default `3`, *Marina Morning*).
   - Each card renders a live auto-playing, looping, muted `<video>` element (`cardVideoRefs`) with reel number, duration badge, weave tag, title, and subtitle.
   - Hovering over a card pauses its `<video>` playback and reveals a `Pause` icon overlay (`hoveredIdx`); left/right navigation shifts the active center reel.

2. **Full-Screen Ambient Story Modal**
   - Clicking the center reel opens a dark-mode full-screen story viewer with:
     - Ambient color-matched radial glow (`accentColor`)
     - Synthesized Web Audio API harmonic chime loop (`AudioContext`, `noteFreq`) with mute/unmute toggle (`Volume2` / `VolumeX`)
     - Keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`) and body scroll lock
     - Wishlist heart toggle (`likedIds`) and **"Add to Cart"** wired to `CartContext.addToCartWithFlight`.

### Part B — The Bridal Collection (`BridalCollectionSection.tsx`)
1. **Full-Width 7-Card Rainbow Arch Fan**
   - Renders 7 borderless portrait arch cards (`BRIDAL_LOOKS` in `src/data/bridal.ts`) using viewport-proportional `vw` spacing (`xVw`, `yVw`), progressive scale (`1 - abs * 0.14`), and radial tilt (`offset * 9.5` deg) so outer cards curve upward without horizontal bottom clipping.
   - Clicking any side arch brings that bridal look smoothly into center focus.

2. **Title & Inline Action Bar**
   - Displays the active bridal saree name (`activeBridal.name`) directly below the center arch, flanked by inline `ChevronLeft`, **"Add to cart"** (`CartContext.addToCartWithFlight`), and `ChevronRight` buttons.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `SilkInMotionSection.tsx`, `BridalCollectionSection.tsx` | Scroll-triggered section header entrances (`top 80%`). |
| `@gsap/react` | Both components | `useGSAP(..., { scope: sectionRef })` hooks. |
| `lucide-react` | Both components | `ChevronLeft`, `ChevronRight`, `Heart`, `Pause`, `Volume2`, `VolumeX`, `X` (`SilkInMotionSection`); `ChevronLeft`, `ChevronRight` (`BridalCollectionSection`). |
| `react` + Web Audio API | Both components | `useEffect` (`AudioContext` ambient synth + keyboard/scroll lock), `useRef` (`cardVideoRefs`), `useState`. |
