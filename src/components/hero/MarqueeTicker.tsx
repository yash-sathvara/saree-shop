import { useEffect, useState } from 'react'
import '../../assets/css/HeroSection.css'

const TICKER_ITEMS = [
  {
    label: 'WOVEN IN KANCHIPURAM',
    desc: 'one saree at a time',
  },
  {
    label: 'TRY THE LOOK',
    desc: 'Eight Kanjivaram looks, styled head to toe',
  },
  {
    label: 'PURE ZARI',
    desc: 'Silver-core zari woven into every temple border',
  },
  {
    label: 'THE RACK',
    desc: 'Browse the full rail of silks',
  },
  {
    label: 'BRIDAL',
    desc: 'Heirloom bridal silks for the day that matters',
  },
]

export function MarqueeTicker() {
  const [hidden, setHidden] = useState(false)
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS]

  useEffect(() => {
    const checkVisibility = () => {
      const weaveEl = document.getElementById('the-weave')
      if (!weaveEl) return
      const rect = weaveEl.getBoundingClientRect()
      // Stay visible from Hero through The Bridal Collection; hide once #the-weave enters view
      setHidden(rect.top < window.innerHeight * 0.72)
    }

    checkVisibility()
    window.addEventListener('scroll', checkVisibility, { passive: true })
    window.addEventListener('resize', checkVisibility)
    return () => {
      window.removeEventListener('scroll', checkVisibility)
      window.removeEventListener('resize', checkVisibility)
    }
  }, [])

  return (
    <div
      className={`noolam-marquee-bar noolam-marquee-fixed ${
        hidden ? 'is-hidden' : ''
      }`}
      aria-label="Highlights"
    >
      <div className="noolam-marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item.label}-${idx}`} className="noolam-marquee-item">
            <span className="noolam-marquee-star" aria-hidden="true">
              ✦
            </span>
            <span className="noolam-marquee-label">{item.label}</span>
            <span className="noolam-marquee-desc">{item.desc}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
