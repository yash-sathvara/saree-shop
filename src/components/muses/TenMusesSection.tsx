import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Plus, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { MUSE_CARDS, type MuseCardItem } from '../../data/muses'
import '../../assets/css/TenMusesSection.css'

gsap.registerPlugin(ScrollTrigger)

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`

const MUSE_CARD_SPACING = 258

export function TenMusesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const textPathRef = useRef<SVGTextPathElement>(null)
  const pausedRef = useRef(false)
  const scrollXRef = useRef(0)
  const dragRef = useRef({ isDown: false, startX: 0, startScrollX: 0 })

  const [infoOpenId, setInfoOpenId] = useState<string | null>(null)
  const { cartCount, addToCartWithFlight } = useCart()

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-muses-header'),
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

  // 3D Concave Cylinder Carousel + Curved TextPath Marquee Loop
  useEffect(() => {
    const total = MUSE_CARDS.length
    const totalWidth = total * MUSE_CARD_SPACING
    let arcOffsetPct = 0
    let rafId = 0

    const tick = () => {
      if (!pausedRef.current && !dragRef.current.isDown) {
        scrollXRef.current = (scrollXRef.current + 0.55) % totalWidth
      }

      const halfSpan = totalWidth / 2
      const normDivisor = Math.max(460, window.innerWidth * 0.44)
      const visibleCutoff = MUSE_CARD_SPACING * 2.45

      for (let i = 0; i < total; i++) {
        const slot = slotRefs.current[i]
        if (!slot) continue

        let x =
          (((i * MUSE_CARD_SPACING - scrollXRef.current) % totalWidth) +
            totalWidth) %
          totalWidth
        if (x > halfSpan) x -= totalWidth

        const absX = Math.abs(x)
        const norm = Math.max(-1.35, Math.min(1.35, x / normDivisor))
        const absN = Math.abs(norm)
        const scale = 0.84 + Math.min(1, absN) * Math.min(1, absN) * 0.24
        const rotateY = norm * -20
        const zDepth = (1 - Math.min(1, absN)) * -85

        // Show only 5 cards at a time (center + 2 left + 2 right)
        const fadeOut =
          absX > visibleCutoff
            ? Math.max(0, 1 - (absX - visibleCutoff) / (MUSE_CARD_SPACING * 0.45))
            : 1

        slot.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), 0px, ${zDepth.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        slot.style.opacity = fadeOut.toFixed(3)
        slot.style.pointerEvents = fadeOut < 0.1 ? 'none' : 'auto'
        slot.style.zIndex = String(10 + Math.round(absN * 10))
      }

      // Animate curved SVG marquee textPath smoothly
      if (textPathRef.current) {
        arcOffsetPct = (arcOffsetPct - 0.035) % 50
        textPathRef.current.setAttribute('startOffset', `${arcOffsetPct.toFixed(3)}%`)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  // Mouse wheel horizontal scrub when hovering the 3D carousel
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    const totalWidth = MUSE_CARDS.length * MUSE_CARD_SPACING

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault()
        scrollXRef.current =
          (((scrollXRef.current + e.deltaX) % totalWidth) + totalWidth) %
          totalWidth
      }
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const handleAddMuse = (muse: MuseCardItem, cardEl: HTMLElement | null) => {
    addToCartWithFlight({
      items: [
        {
          id: muse.id,
          name: muse.title,
          price: muse.price,
          image: muse.image,
          color: muse.accentColor,
        },
      ],
      sourceEl: cardEl,
      previewImage: muse.image,
      previewColor: muse.accentColor,
    })
  }

  return (
    <section id="the-muse" ref={sectionRef} className="noolam-muses-section">
      <div className="noolam-muses-header">
        <div className="noolam-muses-eyebrow">THE MUSE ARCHIVE</div>
        <h2 className="noolam-muses-title">
          Draped in devotion. Worn in{' '}
          <span className="noolam-muses-title-accent">light.</span>
        </h2>
      </div>

      {/* 3D Concave Cylinder Card Track */}
      <div
        ref={carouselRef}
        className="noolam-muses-carousel"
        onMouseEnter={() => {
          pausedRef.current = true
        }}
        onMouseLeave={() => {
          pausedRef.current = false
          dragRef.current.isDown = false
        }}
        onMouseDown={(e) => {
          dragRef.current = {
            isDown: true,
            startX: e.pageX,
            startScrollX: scrollXRef.current,
          }
        }}
        onMouseMove={(e) => {
          if (!dragRef.current.isDown) return
          const totalWidth = MUSE_CARDS.length * MUSE_CARD_SPACING
          const dx = e.pageX - dragRef.current.startX
          scrollXRef.current =
            (((dragRef.current.startScrollX - dx) % totalWidth) + totalWidth) %
            totalWidth
        }}
        onMouseUp={() => {
          dragRef.current.isDown = false
        }}
      >
        <div className="noolam-muses-track">
          {MUSE_CARDS.map((muse, idx) => {
            const infoOpen = infoOpenId === muse.id
            return (
              <div
                key={muse.id}
                ref={(el) => {
                  slotRefs.current[idx] = el
                }}
                className="noolam-muse-slot"
              >
                <article className="noolam-muse-card">
                  <img
                    src={muse.image}
                    alt={muse.title}
                    className="noolam-muse-img"
                    loading="lazy"
                  />
                  <div className="noolam-muse-scrim" />
                  <span className="noolam-muse-index">{muse.index}</span>

                  {infoOpen && (
                    <div className="noolam-muse-info-drawer">
                      <span className="noolam-muse-category">
                        {muse.category}
                      </span>
                      <h4>{muse.title}</h4>
                      <p>{muse.weaveNote}</p>
                      <button
                        type="button"
                        className="noolam-muse-add-btn"
                        onClick={() => setInfoOpenId(null)}
                      >
                        <X size={12} />
                        <span>Close</span>
                      </button>
                    </div>
                  )}

                  <div className="noolam-muse-body">
                    <span className="noolam-muse-category">
                      {muse.category}
                    </span>
                    <h3 className="noolam-muse-name">{muse.title}</h3>
                    <p className="noolam-muse-desc">{muse.description}</p>

                    <div className="noolam-muse-footer">
                      <span className="noolam-muse-price">
                        {formatINR(muse.price)}
                      </span>

                      <div className="noolam-muse-actions">
                        <button
                          type="button"
                          className="noolam-muse-add-btn"
                          onClick={(e) =>
                            handleAddMuse(
                              muse,
                              e.currentTarget.closest('.noolam-muse-card'),
                            )
                          }
                        >
                          <span>ADD TO CART</span>
                          <Plus size={12} strokeWidth={2.4} />
                        </button>

                        <button
                          type="button"
                          className="noolam-muse-info-btn"
                          aria-label={`Details for ${muse.title}`}
                          onClick={() =>
                            setInfoOpenId(infoOpen ? null : muse.id)
                          }
                        >
                          i
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>

      {/* Curved Upward-Arching SVG Marquee */}
      <div className="noolam-muses-marquee-wrap" aria-hidden="true">
        <svg
          className="noolam-muses-arc-svg"
          viewBox="0 0 1440 108"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <path id="noolam-muse-arc-path" d="M -220,70 Q 720,-68 1660,70" />
          </defs>
          <text className="noolam-muses-arc-text">
            <textPath ref={textPathRef} href="#noolam-muse-arc-path" startOffset="0%">
              {[0, 1, 2, 3].map((copy) => (
                <tspan key={copy}>
                  Ten silks.{' '}
                  <tspan className="noolam-muses-arc-accent">Ten muses.</tspan>
                  {'  •  Every thread '}
                  <tspan className="noolam-muses-arc-accent">an offering.</tspan>
                  {'  •  Woven by hand. '}
                  <tspan className="noolam-muses-arc-accent">
                    Worn in devotion.
                  </tspan>
                  {'  •  '}
                </tspan>
              ))}
            </textPath>
          </text>
        </svg>
      </div>

      <div className="noolam-muses-cta-row">
        <button type="button" className="noolam-muses-cart-btn">
          <span>View cart · {cartCount}</span>
          <span className="noolam-muses-cart-circle" aria-hidden="true">
            <ShoppingBag size={13} />
          </span>
        </button>

        <a href="#the-rack" className="noolam-muses-rack-link">
          <span>Shop the Rack</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  )
}
