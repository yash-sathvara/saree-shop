import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { BRIDAL_LOOKS } from '../../data/bridal'
import '../../assets/css/BridalCollectionSection.css'

gsap.registerPlugin(ScrollTrigger)

export function BridalCollectionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const centerArchRef = useRef<HTMLButtonElement>(null)
  const [centerIdx, setCenterIdx] = useState(3)
  const [addedFeedback, setAddedFeedback] = useState(false)
  const { addToCartWithFlight } = useCart()

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-bridal-header'),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      )
    },
    { scope: sectionRef },
  )

  const shift = (dir: -1 | 1) => {
    setCenterIdx((prev) => (prev + dir + BRIDAL_LOOKS.length) % BRIDAL_LOOKS.length)
    setAddedFeedback(false)
  }

  const activeBridal = BRIDAL_LOOKS[centerIdx]

  const handleAddToCart = () => {
    addToCartWithFlight({
      items: [
        {
          id: activeBridal.id,
          name: activeBridal.name,
          price: activeBridal.price,
          image: activeBridal.image,
          color: activeBridal.accentColor,
        },
      ],
      sourceEl: centerArchRef.current,
      previewImage: activeBridal.image,
      previewColor: activeBridal.accentColor,
    })
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1600)
  }

  const getFanStyle = (idx: number) => {
    const total = BRIDAL_LOOKS.length
    let offset = idx - centerIdx
    if (offset > total / 2) offset -= total
    if (offset < -total / 2) offset += total

    const abs = Math.abs(offset)
    const sign = Math.sign(offset)
    const xVw = sign * (abs * 15.6 - abs * abs * 0.6)
    const yVw = abs * -1.0
    const rotate = offset * 9.5
    const scale = Math.max(0.56, 1 - abs * 0.14)
    const opacity =
      abs > 3 ? 0 : abs === 0 ? 1 : abs === 1 ? 0.95 : abs === 2 ? 0.84 : 0.55
    const blur = abs >= 3 ? 0.8 : 0

    return {
      transform: `translateX(${xVw}vw) translateY(${yVw}vw) rotate(${rotate}deg) scale(${scale})`,
      opacity,
      zIndex: 15 - abs,
      filter: blur > 0 ? `blur(${blur}px)` : 'none',
      pointerEvents: (abs > 3 ? 'none' : 'auto') as 'none' | 'auto',
    }
  }

  return (
    <section id="bridal" ref={sectionRef} className="noolam-bridal-section">
      <div className="noolam-bridal-header">
        <div className="noolam-bridal-eyebrow">
          FOR THE MUHURTHAM AND EVERY VOW AFTER
        </div>
        <h2 className="noolam-bridal-title">
          The Bridal{' '}
          <span className="noolam-bridal-title-accent">Collection</span>
        </h2>
      </div>

      <div className="noolam-bridal-fan-wrap">
        {BRIDAL_LOOKS.map((look, idx) => {
          const isCenter = idx === centerIdx
          return (
            <button
              key={look.id}
              ref={isCenter ? centerArchRef : undefined}
              type="button"
              style={getFanStyle(idx)}
              className={`noolam-bridal-arch-btn ${isCenter ? 'is-center' : ''}`}
              aria-label={look.name}
              onClick={() => {
                if (!isCenter) {
                  setCenterIdx(idx)
                  setAddedFeedback(false)
                }
              }}
            >
              <img
                src={look.image}
                alt={look.name}
                className="noolam-bridal-arch-img"
                loading="lazy"
              />
            </button>
          )
        })}
      </div>

      <div className="noolam-bridal-details">
        <h3 className="noolam-bridal-name">{activeBridal.name}</h3>
        <div className="noolam-bridal-actions">
          <button
            type="button"
            className="noolam-bridal-arrow"
            aria-label="Previous bridal silk"
            onClick={() => shift(-1)}
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            className="noolam-bridal-cart-btn"
            onClick={handleAddToCart}
          >
            {addedFeedback ? 'Added to cart' : 'Add to cart'}
          </button>

          <button
            type="button"
            className="noolam-bridal-arrow"
            aria-label="Next bridal silk"
            onClick={() => shift(1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
