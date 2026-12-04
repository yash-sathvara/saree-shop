# Section 2 — Six Moods. Timeless Drapes

- **Reference Clip:** `src/assets/videos/section_videos/2-model-section.mp4`
- **Component:** [`src/components/moods/SixMoodsSection.tsx`](../../src/components/moods/SixMoodsSection.tsx)
- **Data File:** [`src/data/moods.ts`](../../src/data/moods.ts)
- **Stylesheet:** [`src/assets/css/SixMoodsSection.css`](../../src/assets/css/SixMoodsSection.css)

---

## Implemented UI & Interactive Features

1. **Wavy Crimson Transition Ribbon**
   - Full-width repeating editorial strip (`KANJIVARAM`, `PURE ZARI`, `HANDWOVEN`, `TEMPLE BORDERS`, `BRIDAL SILK`) topped with a responsive SVG wave path.

2. **6-Card SVG Jharokha Gallery**
   - Displays 6 curated mood cards from `MOOD_CARDS` (`src/data/moods.ts`) using portrait photography in `src/assets/images/moods/`.
   - Uses a shared normalized SVG `<clipPath id="noolam-jharokha-clip" clipPathUnits="objectBoundingBox">` (`JHAROKHA_CLIP_PATH_NORMALIZED`) so every card image is masked cleanly into a traditional scalloped Mughal/temple jharokha arch at any viewport size, framed by an outer SVG stroke (`JHAROKHA_OUTER_PATH`).
   - Each card links smoothly to `#try-the-look` and displays its collection title and subtitle underneath.

---

## Packages Used

| Package | Where Used | Purpose |
| :--- | :--- | :--- |
| `gsap` + `gsap/ScrollTrigger` | `SixMoodsSection.tsx` | Scroll-triggered header fade-in and staggered card entrance (`stagger: 0.08`, `power3.out`). |
| `@gsap/react` | `SixMoodsSection.tsx` | `useGSAP(..., { scope: sectionRef })` for scoped entrance animation. |
| `react` | `SixMoodsSection.tsx` | `useRef` for `sectionRef`, `headerRef`, and `cardsRef`. |
