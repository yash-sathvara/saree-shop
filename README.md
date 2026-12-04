# NOOLAM — Saree Shop Animation

An interactive luxury Indian silk saree showcase and e-commerce web experience (**NOOLAM**), built with **React 19**, **TypeScript**, **Vite**, **GSAP (`@gsap/react` + `ScrollTrigger`)**, and **Lucide React**.

> **Current Status:** All 8 visual sections, global cart fly-to-bag state (`CartContext`), interactive sliders/carousels, HTML5 video players, canvas silk-weave engine, and responsive section stylesheets are implemented under `src/` and verified with `pnpm build` and `pnpm lint`.

---

## Tech Stack & Package Inventory

| Package | Version (`package.json`) | Status | Purpose & Implementation Scope |
| :--- | :--- | :--- | :--- |
| `react` / `react-dom` | `^19.3.1` | Active | Core UI rendering, state (`useState`, `useMemo`), refs (`useRef`), effects (`useEffect`), and React Context (`CartContext`) across `src/`. |
| `gsap` | `^3.15.1` | Active | Scroll-scrubbed timelines (`ScrollTrigger`), entrance animations, fly-to-cart flight curves (`CartContext.tsx`), and canvas ticker/tweens (`weaveRibbonEngine.tsx`). |
| `@gsap/react` | `^2.1.2` | Active | Scoped `useGSAP()` hook with automatic cleanup across all section components (`HeroSection`, `SixMoodsSection`, `TryTheLookSection`, `PickASilkSection`, `TheRailSection`, `TenMusesSection`, `FeelTheDrapeSection`, `SilkInMotionSection`, `BridalCollectionSection`, `ThreeSilksSection`). |
| `lucide-react` | `^1.80.0` | Active | Crisp vector UI icons (`ShoppingBag`, `Heart`, `Plus`, `ChevronLeft`, `ChevronRight`, `ArrowRight`, `ArrowUpRight`, `ArrowUp`, `Pause`, `Volume2`, `VolumeX`, `Menu`, `X`, `Check`, `ChevronDown`) across navigation, cards, modals, and controls. |
| `framer-motion` | `^14.14.0` | Installed (Unused) | Listed in `package.json`; runtime animations are currently implemented via GSAP, `requestAnimationFrame`, and CSS transitions/keyframes. |
| `typescript` | `~6.0.3` | Dev / Build | Strict TypeScript compilation (`tsc -b`) with typed data models in `src/data/*.ts`. |
| `vite` / `@vitejs/plugin-react` | `^8.3.6` / `^6.1.2` | Dev / Build | Fast HMR dev server and production bundling (`vite build`). |
| `eslint` / `typescript-eslint` | `^10.14.0` / `^8.72.1` | Dev / Lint | Static code & React Hooks linting (`eslint .`). |

---

## Project Structure

```text
saree-animation/
├── docs/
│   ├── ARCHITECTURE_AND_PACKAGES.md      # Global architecture, CartContext, CSS & package usage map
│   ├── VIDEO_REFERENCE_ANALYSIS.md       # Video breakdown + implemented file mapping
│   └── sections/                         # Detailed per-section technical documentation
│       ├── 01-hero-and-chrome.md         # Navbar, MarqueeTicker & HeroSection
│       ├── 02-six-moods.md               # SixMoodsSection (SVG Jharokha gallery)
│       ├── 03-try-the-look.md            # TryTheLookSection (Hotspot lookbook & Cart flight)
│       ├── 04-pick-a-silk.md             # PickASilkSection (Parabolic 3D tilt carousel)
│       ├── 05-the-rail.md                # TheRailSection (Interactive garment rack & spotlight)
│       ├── 06-ten-muses-and-drape.md     # TenMusesSection & FeelTheDrapeSection (3D cylinder + video)
│       ├── 07-silk-in-motion-and-bridal.md # SilkInMotionSection & BridalCollectionSection
│       └── 08-three-silks-and-footer.md  # ThreeSilksSection (Canvas weave) & FooterSection
├── public/                               # Static public assets
├── scratch/                              # Ignored local workspace for extracted video frames
├── src/
│   ├── assets/
│   │   ├── css/                          # Dedicated per-section stylesheets (10 CSS files)
│   │   ├── images/                       # Showroom, curtains, models, moods, looks & 27 rail PNGs
│   │   └── videos/                       # saree-shop.mp4 + section_videos/ (1–8)
│   ├── components/
│   │   ├── bridal/                       # BridalCollectionSection.tsx
│   │   ├── footer/                       # ThreeSilksSection.tsx, weaveRibbonEngine.tsx, FooterSection.tsx
│   │   ├── hero/                         # Navbar.tsx, HeroSection.tsx, MarqueeTicker.tsx
│   │   ├── lookbook/                     # TryTheLookSection.tsx, PieceThumbnail.tsx
│   │   ├── moods/                        # SixMoodsSection.tsx
│   │   ├── muses/                        # TenMusesSection.tsx, FeelTheDrapeSection.tsx
│   │   ├── rail/                         # TheRailSection.tsx, GarmentHangerGraphic.tsx
│   │   ├── reels/                        # SilkInMotionSection.tsx
│   │   └── silks/                        # PickASilkSection.tsx
│   ├── context/
│   │   └── CartContext.tsx               # Shared cart state + GSAP parabolic fly-to-cart engine
│   ├── data/                             # Typed catalogs (moods, looks, silks, railItems, muses, reels, bridal, threeSilks)
│   ├── App.css
│   ├── App.tsx                           # Root composition & CartProvider wrapper
│   ├── index.css
│   └── main.tsx                          # React root mount
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **pnpm** (or `npm`)

### Installation & Development

```bash
# Install dependencies
pnpm install

# Start the Vite dev server with HMR
pnpm dev

# Type-check and build for production
pnpm build

# Run ESLint
pnpm lint

# Preview the production build locally
pnpm preview
```

---

## Documentation Index

- [Architecture & Package Usage Guide](./docs/ARCHITECTURE_AND_PACKAGES.md) — Shared state (`CartContext`), CSS organization, and exact package-to-component mapping.
- [Video Reference & Section Analysis](./docs/VIDEO_REFERENCE_ANALYSIS.md) — Breakdown of `saree-shop.mp4` and `section_videos/` mapped to implemented components.
- **Per-Section Documentation (`docs/sections/`):**
  1. [Section 1 — Global Chrome & Hero Showcase](./docs/sections/01-hero-and-chrome.md)
  2. [Section 2 — Six Moods. Timeless Drapes](./docs/sections/02-six-moods.md)
  3. [Section 3 — Try the Look (Interactive Lookbook)](./docs/sections/03-try-the-look.md)
  4. [Section 4 — Pick a Silk (Parabolic Card Carousel)](./docs/sections/04-pick-a-silk.md)
  5. [Section 5 — Every Silk, on the Rail](./docs/sections/05-the-rail.md)
  6. [Section 6 — Ten Muses & Feel the Drape](./docs/sections/06-ten-muses-and-drape.md)
  7. [Section 7 — Silk, in Motion & The Bridal Collection](./docs/sections/07-silk-in-motion-and-bridal.md)
  8. [Section 8 — Three Silks, One Weave & NOOLAM Footer](./docs/sections/08-three-silks-and-footer.md)
