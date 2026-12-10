import { lazy, Suspense } from 'react'
import { BridalCollectionSection } from './components/bridal/BridalCollectionSection'
import { FooterSection } from './components/footer/FooterSection'
import { ThreeSilksSection } from './components/footer/ThreeSilksSection'
import { HeroSection } from './components/hero/HeroSection'
import { MarqueeTicker } from './components/hero/MarqueeTicker'
import { Navbar } from './components/hero/Navbar'
import { TryTheLookSection } from './components/lookbook/TryTheLookSection'
import { SixMoodsSection } from './components/moods/SixMoodsSection'
import { FeelTheDrapeSection } from './components/muses/FeelTheDrapeSection'
import { TenMusesSection } from './components/muses/TenMusesSection'
import { TheRailSection } from './components/rail/TheRailSection'
import { SilkInMotionSection } from './components/reels/SilkInMotionSection'
import { PickASilkSection } from './components/silks/PickASilkSection'
import { CartProvider } from './context/CartContext'

const SareeTestPage = import.meta.env.DEV
  ? lazy(() =>
      import('./components/3d/SareeTestPage').then((m) => ({
        default: m.SareeTestPage,
      })),
    )
  : null

export function App() {
  if (
    import.meta.env.DEV &&
    SareeTestPage &&
    typeof window !== 'undefined' &&
    window.location.search.includes('test-3d')
  ) {
    return (
      <Suspense fallback={null}>
        <SareeTestPage />
      </Suspense>
    )
  }

  return (
    <CartProvider>
      <div className="noolam-app">
        <Navbar />
        <main>
          <HeroSection />
          <SixMoodsSection />
          <TryTheLookSection />
          <PickASilkSection />
          <TheRailSection />
          <TenMusesSection />
          <FeelTheDrapeSection />
          <SilkInMotionSection />
          <BridalCollectionSection />
          <ThreeSilksSection />
        </main>
        <FooterSection />
        <MarqueeTicker />
      </div>
    </CartProvider>
  )
}

export default App
