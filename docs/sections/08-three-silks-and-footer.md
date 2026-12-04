# Section 8 — Three Silks, One Weave & NOOLAM Footer

- **Reference Clip:** `src/assets/videos/section_videos/8-footer-section.mp4`
- **Components:**
  - [`src/components/footer/ThreeSilksSection.tsx`](../../src/components/footer/ThreeSilksSection.tsx)
  - [`src/components/footer/weaveRibbonEngine.tsx`](../../src/components/footer/weaveRibbonEngine.tsx)
  - [`src/components/footer/FooterSection.tsx`](../../src/components/footer/FooterSection.tsx)
- **Data File:** [`src/data/threeSilks.ts`](../../src/data/threeSilks.ts)
- **Stylesheet:** [`src/assets/css/ThreeSilksFooter.css`](../../src/assets/css/ThreeSilksFooter.css)

---

## Implemented UI & Interactive Features

### Part A — Interactive Silk Weave Configurator (`ThreeSilksSection.tsx` + `weaveRibbonEngine.tsx`)
1. **Canvas 2D Silk-Mesh Ribbon Engine (`WeaveRibbonEngine`)**
   - Preloads the 10 saree images from `THREE_SILK_SWATCHES` (`src/data/threeSilks.ts`), detects each garment's opaque bounding box, crops the woven cloth midsection, and builds seamless mirror-tiled `ImageBitmap` / `<canvas>` texture strips (`buildStrip`).
   - Renders 3 fine guide lines on `<canvas>` (`canvasRef`) and sweeps each selected silk in from the left as a shaded, twisted cloth ribbon mesh (`STEP = 4px` rotated slices with 21 pre-built `FOLD_STYLES` light/shadow shading tones).
   - Once 3 silks are selected, the ribbons interlace into a twisting 3-strand braid (`"Woven as one"`).

2. **3-Column Control Bar**
   - **Left (`I`, `II`, `III` Thread Slots):** Displays each chosen silk name (or `"A thread, waiting"`) with an `X` button to remove individual strands.
   - **Center (10 Circular Saree Swatches):** Hovering/selecting updates the status headline (`"Choose a silk to weave it in"` → swatch name & price → `"Woven as one"`), with Roman numeral badges (`I`, `II`, `III`) on active swatches.
   - **Right (Dynamic Pricing & Weave Trigger):** Displays strikethrough subtotal + 10% 3-silk discount total (`₹0` → `₹37,350` → `₹63,810`) and the gold **"Add the weave to bag"** button (enabled when 3 silks are selected). Clicking triggers `engine.playWeave(3)` (3-second weave animation) and resets the 3 slots afterward.

### Part B — Floating Crimson `NOOLAM` Footer (`FooterSection.tsx`)
- **Floating Rounded Card:** Inset ruby-magenta to deep-burgundy gradient card (`border-radius: 20px`) with corner studs over a dark copper backdrop.
- **Top Brand Row:** Bold **"Woven with heritage. Draped for today."** (`today.` in gold) and italic serif `NOOLAM` wordmark.
- **5-Column Grid:** `SHOP`, `EXPLORE` (section anchor links), `SUPPORT`, `LEGAL`, and `STAY UPDATED` (email newsletter form with inline `"Joined"` confirmation + `Back to top` smooth-scroll button), followed by `© 2026 NOOLAM. All rights reserved.`.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `ThreeSilksSection.tsx`, `weaveRibbonEngine.tsx` | Header scroll entrance (`ThreeSilksSection`), plus `gsap.to()` strand tweens and `gsap.ticker` 60fps canvas render loop (`weaveRibbonEngine.tsx`). |
| `@gsap/react` | `ThreeSilksSection.tsx` | `useGSAP(..., { scope: sectionRef })` hook. |
| `lucide-react` | `ThreeSilksSection.tsx`, `FooterSection.tsx` | `X` (remove thread slot) and `ArrowUp` (back to top). |
| `react` + HTML5 Canvas | All 3 files | `useEffect`, `useMemo`, `useRef`, `useState`, `<canvas>` 2D context & `ImageBitmap`. |
