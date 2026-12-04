# Section 3 — Try the Look (Interactive Lookbook)

- **Reference Clip:** `src/assets/videos/section_videos/3-select-saree-section.mp4`
- **Components:**
  - [`src/components/lookbook/TryTheLookSection.tsx`](../../src/components/lookbook/TryTheLookSection.tsx)
  - [`src/components/lookbook/PieceThumbnail.tsx`](../../src/components/lookbook/PieceThumbnail.tsx)
- **Data File:** [`src/data/looks.ts`](../../src/data/looks.ts)
- **Stylesheet:** [`src/assets/css/TryTheLookSection.css`](../../src/assets/css/TryTheLookSection.css)

---

## Implemented UI & Interactive Features

1. **8-Model Runway Lineup (Initial View)**
   - Horizontal showcase of 8 full-body styled saree looks from `LOOKS` (`src/data/looks.ts`), centered on `centerIndex` (defaulting to index `2`, *Rani Pink Peacock*) with left/right chevron navigation (`handleShift`) and click-to-inspect.

2. **Split Lookbook & Interactive Hotspot Inspector (Expanded View)**
   - Selecting any model transitions into a 2-column inspector:
     - **Left Stage:** Centered full-body model cutout with interactive `+` circular hotspot pins positioned at exact `(x, y)` percentages for each styled piece (`saree`, `blouse`, `choker`, `jhumka`, `oddiyanam`, `bangles`). Clicking a hotspot highlights the corresponding item in the panel.
     - **Right Curated Panel:** Displays each piece with a custom thumbnail (`PieceThumbnail.tsx`), title, price in INR (`formatINR`), checkbox selection toggle (`selectedPieceIds`), live dynamic total price (`totalPrice` via `useMemo`), and **"Add Full Look"** button wired to `CartContext.addToCartWithFlight`.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `TryTheLookSection.tsx` | Scroll-triggered header entrance (`top 78%`). |
| `@gsap/react` | `TryTheLookSection.tsx` | `useGSAP(..., { scope: sectionRef })` hook. |
| `lucide-react` | `TryTheLookSection.tsx` | `ArrowLeft`, `Check`, `ChevronLeft`, `ChevronRight`, `Plus`, `ShoppingBag`. |
| `react` | `TryTheLookSection.tsx` | `useState` (center index, inspected look, active/selected pieces, added feedback), `useMemo` (`totalPrice`), `useRef`. |
