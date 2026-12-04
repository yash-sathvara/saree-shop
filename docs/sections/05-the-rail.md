# Section 5 — Every Silk, on the Rail

- **Reference Clip:** `src/assets/videos/section_videos/5-all-cloths-with-engal-section.mp4`
- **Components:**
  - [`src/components/rail/TheRailSection.tsx`](../../src/components/rail/TheRailSection.tsx)
  - [`src/components/rail/GarmentHangerGraphic.tsx`](../../src/components/rail/GarmentHangerGraphic.tsx)
- **Data File:** [`src/data/railItems.ts`](../../src/data/railItems.ts)
- **Stylesheet:** [`src/assets/css/TheRailSection.css`](../../src/assets/css/TheRailSection.css)

---

## Implemented UI & Interactive Features

1. **Category Filter Bar**
   - Interactive category pills (`RAIL_CATEGORIES`) with live item counts computed via `useMemo` across the 27 garments in `RAIL_ITEMS` (`src/data/railItems.ts`, backed by 27 transparent PNGs in `src/assets/images/rail/`).

2. **Interactive Hanging Garment Rack**
   - Garments hang from a horizontal chrome/wood rod using `GarmentHangerGraphic.tsx`.
   - Supports smooth `requestAnimationFrame`-interpolated horizontal scrolling via mouse wheel, click-and-drag (`dragStateRef`), and left/right navigation buttons.

3. **Full-Screen Spotlight Modal**
   - Clicking any hanging garment opens a spotlight modal with:
     - `FRONT` / `BACK` view switcher (`viewSide`)
     - Size selector (`34`, `36`, `38`, `40`, `42`)
     - Wishlist heart toggle (`likedIds`)
     - Previous/next garment stepping (`handleShiftSpotlight`)
     - **"Add to Bag"** action wired to `CartContext.addToCartWithFlight` (using `centerGarmentRef` as flight origin).

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `TheRailSection.tsx` | Scroll-triggered header entrance (`top 80%`). |
| `@gsap/react` | `TheRailSection.tsx` | `useGSAP(..., { scope: sectionRef })` hook. |
| `lucide-react` | `TheRailSection.tsx` | `ChevronLeft`, `ChevronRight`, `Heart`, `X`. |
| `react` | `TheRailSection.tsx` | `useState`, `useMemo` (filtering & counts), `useRef` (drag/scroll targets), `useEffect` (smooth `rAF` scroll & keyboard/body lock). |
