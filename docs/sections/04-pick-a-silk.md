# Section 4 — Pick a Silk (Parabolic Card Carousel)

- **Reference Clip:** `src/assets/videos/section_videos/4-select-saree-with-card-section.mp4`
- **Component:** [`src/components/silks/PickASilkSection.tsx`](../../src/components/silks/PickASilkSection.tsx)
- **Data File:** [`src/data/silks.ts`](../../src/data/silks.ts)
- **Stylesheet:** [`src/assets/css/PickASilkSection.css`](../../src/assets/css/PickASilkSection.css)

---

## Implemented UI & Interactive Features

1. **9-Card Color-Blocked Editorial Deck**
   - Renders 9 vibrant silk cards from `SILK_CARDS` (`src/data/silks.ts`), each featuring a saturated editorial background color, oversized condensed uppercase 2-line title, weave metadata, INR price, cutout model photography, wishlist heart toggle (`likedIds`), and `+` quick-add-to-bag button (`CartContext.addToCartWithFlight`).

2. **Continuous Parabolic Arch & 3D Tilt Carousel (`requestAnimationFrame`)**
   - Uses a `requestAnimationFrame` loop (`updateCurve`) that advances `scrollX` continuously (`+1.65px/frame`, pausing on hover via `pausedRef`).
   - Computes each card's normalized horizontal offset `norm = x / normDivisor` relative to the viewport center and applies a parabolic vertical drop (`arcY = norm * norm * 62`), dynamic rotation (`tiltDeg = norm * 9.5`), subtle scale (`Math.max(0.88, 1 - Math.abs(norm) * 0.04)`), and depth-ordered `zIndex`.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `PickASilkSection.tsx` | Scroll-triggered header entrance (`top 80%`). |
| `@gsap/react` | `PickASilkSection.tsx` | `useGSAP(..., { scope: sectionRef })` hook. |
| `lucide-react` | `PickASilkSection.tsx` | `Heart` (wishlist toggle) and `Plus` (quick-add to bag). |
| `react` | `PickASilkSection.tsx` | `useEffect` (`requestAnimationFrame` parabolic loop), `useRef` (`slotRefs`, `pausedRef`), `useState` (`likedIds`). |
