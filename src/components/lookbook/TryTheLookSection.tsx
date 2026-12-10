import { useEffect, useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { LOOKS, type LookItem } from '../../data/looks'
import { PieceThumbnail } from './PieceThumbnail'
import '../../assets/css/TryTheLookSection.css'

gsap.registerPlugin(ScrollTrigger)

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`

export function TryTheLookSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const runwayRef = useRef<HTMLDivElement>(null)
  const activeVisualRef = useRef<HTMLDivElement>(null)
  const wheelStateRef = useRef({ accum: 0, lastStepAt: 0 })
  const { addToCartWithFlight } = useCart()
  const [centerIndex, setCenterIndex] = useState(2) // Start focused on Rani Pink Peacock
  const [inspectedLook, setInspectedLook] = useState<LookItem | null>(null)
  const [activePieceId, setActivePieceId] = useState<string>('saree')
  const [selectedPieceIds, setSelectedPieceIds] = useState<string[]>([
    'saree',
    'blouse',
    'choker',
    'jhumka',
    'oddiyanam',
    'bangles',
  ])
  const [addedFeedback, setAddedFeedback] = useState(false)

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-lookbook-header'),
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        },
      )
    },
    { scope: sectionRef },
  )

  useGSAP(
    () => {
      if (!inspectedLook || !sectionRef.current) return
      const pins = sectionRef.current.querySelectorAll('.noolam-hotspot-pin')
      const topbar = sectionRef.current.querySelector('.noolam-inspector-topbar')
      const pills = sectionRef.current.querySelector('.noolam-look-pills')

      if (topbar) {
        gsap.fromTo(
          topbar,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', delay: 0.12 },
        )
      }
      if (pills) {
        gsap.fromTo(
          pills,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', delay: 0.16 },
        )
      }
      if (pins.length > 0) {
        gsap.fromTo(
          pins,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.34,
            stagger: 0.04,
            delay: 0.25,
            ease: 'back.out(1.7)',
          },
        )
      }
    },
    { scope: sectionRef, dependencies: [inspectedLook?.id] },
  )

  const currentLook = inspectedLook ?? LOOKS[centerIndex]

  const totalPrice = useMemo(
    () =>
      currentLook.pieces
        .filter((p) => selectedPieceIds.includes(p.id))
        .reduce((sum, p) => sum + p.price, 0),
    [currentLook, selectedPieceIds],
  )

  const togglePiece = (id: string) => {
    setSelectedPieceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleOpenLook = (look: LookItem, idx: number) => {
    setCenterIndex(idx)
    setInspectedLook(look)
    setActivePieceId('saree')
    setSelectedPieceIds(look.pieces.map((p) => p.id))
    setAddedFeedback(false)
  }

  const handleShift = (dir: -1 | 1) => {
    setCenterIndex((prev) => (prev + dir + LOOKS.length) % LOOKS.length)
  }

  // Horizontal wheel scroll inside the runway carousel; vertical page scroll outside
  useEffect(() => {
    const el = runwayRef.current
    if (!el || inspectedLook !== null) return

    const onWheel = (e: WheelEvent) => {
      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (delta === 0) return

      e.preventDefault()
      const now = performance.now()
      if (now - wheelStateRef.current.lastStepAt < 180) return

      wheelStateRef.current.accum += delta
      if (Math.abs(wheelStateRef.current.accum) >= 45) {
        const dir: -1 | 1 = wheelStateRef.current.accum > 0 ? 1 : -1
        wheelStateRef.current.accum = 0
        wheelStateRef.current.lastStepAt = now
        setCenterIndex((prev) => (prev + dir + LOOKS.length) % LOOKS.length)
      }
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [inspectedLook])

  const handleAddFullLook = (buttonEl: HTMLElement | null) => {
    const selected = currentLook.pieces.filter((p) =>
      selectedPieceIds.includes(p.id),
    )
    if (selected.length === 0) return

    addToCartWithFlight({
      items: selected.map((p) => ({
        id: `${currentLook.id}-${p.id}`,
        name: p.name,
        price: p.price,
        image: currentLook.image,
        color: p.swatchColor,
      })),
      sourceEl: activeVisualRef.current ?? buttonEl,
      previewImage: currentLook.image,
      previewColor: selected[0].swatchColor,
    })

    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1800)
  }

  const getCarouselStyle = (idx: number) => {
    const total = LOOKS.length
    let offset = idx - centerIndex
    if (offset > total / 2) offset -= total
    if (offset < -total / 2) offset += total

    const abs = Math.abs(offset)
    const isInspecting = inspectedLook !== null

    if (isInspecting) {
      if (offset === 0) {
        return {
          transform: 'translateX(0px) translateY(-10px) scale(1.16)',
          opacity: 1,
          zIndex: 14,
          filter: 'none',
          pointerEvents: 'auto' as const,
        }
      }

      const sideShift = offset < 0 ? -560 : 560
      const translateX = offset * 175 + sideShift
      const scale = Math.max(0.58, 1 - abs * 0.14)
      return {
        transform: `translateX(${translateX}px) scale(${scale})`,
        opacity: 0,
        zIndex: 10 - abs,
        filter: 'none',
        pointerEvents: 'none' as const,
      }
    }

    const translateX = offset * 175
    const scale = Math.max(0.58, 1 - abs * 0.14)
    const opacity = abs > 2 ? 0 : abs === 0 ? 1 : abs === 1 ? 0.85 : 0.55
    const blur = abs >= 2 ? (abs - 1) * 1.4 : 0
    const zIndex = 10 - abs * 2

    return {
      transform: `translateX(${translateX}px) scale(${scale})`,
      opacity,
      zIndex,
      filter: blur > 0 ? `blur(${blur}px)` : 'none',
      visibility: (abs > 3 ? 'hidden' : 'visible') as 'hidden' | 'visible',
      transition: abs > 3 ? 'none' : undefined,
      pointerEvents: (abs > 2 ? 'none' : 'auto') as 'none' | 'auto',
    }
  }

  return (
    <section
      id="try-the-look"
      ref={sectionRef}
      className={`noolam-lookbook-section ${inspectedLook ? 'is-inspecting' : ''}`}
    >
      <div className="noolam-lookbook-inner">
        <div
          className={`noolam-lookbook-header ${
            inspectedLook ? 'is-collapsed' : ''
          }`}
        >
          <div>
            <div className="noolam-lookbook-eyebrow">STYLED HEAD TO TOE</div>
            <h2 className="noolam-lookbook-title">
              Try the{' '}
              <span className="noolam-lookbook-title-accent">Look.</span>
            </h2>
            <p className="noolam-lookbook-subtitle">
              Eight looks, styled head to toe. Tap a look to see the pieces.
            </p>
          </div>
        </div>

        <div ref={runwayRef} className="noolam-runway-wrap">
          <div className="noolam-runway-stage">
            {inspectedLook && (
              <div className="noolam-inspector-topbar">
                <div>
                  <span className="noolam-inspector-code">
                    {inspectedLook.code}
                  </span>
                  <h3 className="noolam-inspector-name">
                    {inspectedLook.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="noolam-back-btn"
                  onClick={() => setInspectedLook(null)}
                >
                  <ArrowLeft size={14} />
                  <span>All 8 Looks</span>
                </button>
              </div>
            )}

            {!inspectedLook && (
              <button
                type="button"
                className="noolam-runway-nav-btn is-prev"
                aria-label="Previous look"
                onClick={() => handleShift(-1)}
              >
                <ChevronLeft size={18} />
              </button>
            )}

            {LOOKS.map((look, idx) => {
              const isCenter = idx === centerIndex
              const showHotspots = Boolean(inspectedLook && isCenter)

              return (
                <div
                  key={look.id}
                  ref={isCenter ? activeVisualRef : undefined}
                  style={getCarouselStyle(idx)}
                  className={`noolam-runway-model-btn ${
                    isCenter ? 'is-center' : ''
                  } ${showHotspots ? 'is-zoomed' : ''}`}
                  role={!showHotspots ? 'button' : undefined}
                  tabIndex={!showHotspots ? 0 : undefined}
                  onClick={() => {
                    if (inspectedLook) return
                    if (isCenter) {
                      handleOpenLook(look, idx)
                    } else {
                      setCenterIndex(idx)
                    }
                  }}
                  onKeyDown={(e) => {
                    if (inspectedLook) return
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      if (isCenter) {
                        handleOpenLook(look, idx)
                      } else {
                        setCenterIndex(idx)
                      }
                    }
                  }}
                >
                  <div className="noolam-model-hotspot-box">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="noolam-runway-model-img"
                    />
                    {showHotspots &&
                      look.pieces.map((piece) => (
                        <button
                          key={piece.id}
                          type="button"
                          style={{ left: `${piece.x}%`, top: `${piece.y}%` }}
                          className={`noolam-hotspot-pin ${
                            activePieceId === piece.id ? 'is-active' : ''
                          }`}
                          aria-label={`${piece.number}. ${piece.name}`}
                          title={`${piece.name} — ${formatINR(piece.price)}`}
                          onMouseEnter={() => setActivePieceId(piece.id)}
                          onClick={(e) => {
                            e.stopPropagation()
                            setActivePieceId(piece.id)
                          }}
                        >
                          {piece.number}
                        </button>
                      ))}
                  </div>
                  {!inspectedLook && (
                    <span className="noolam-runway-model-pill">
                      {isCenter ? `Inspect · ${look.title}` : look.title}
                    </span>
                  )}
                </div>
              )
            })}

            {!inspectedLook && (
              <button
                type="button"
                className="noolam-runway-nav-btn is-next"
                aria-label="Next look"
                onClick={() => handleShift(1)}
              >
                <ChevronRight size={18} />
              </button>
            )}

            {inspectedLook && (
              <div className="noolam-look-pills">
                {LOOKS.map((look, idx) => (
                  <button
                    key={look.id}
                    type="button"
                    className={`noolam-look-pill ${
                      inspectedLook.id === look.id ? 'is-active' : ''
                    }`}
                    onClick={() => handleOpenLook(look, idx)}
                  >
                    {look.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          <PiecesSidebar
            look={currentLook}
            activePieceId={activePieceId}
            selectedPieceIds={selectedPieceIds}
            totalPrice={totalPrice}
            addedFeedback={addedFeedback}
            onHoverPiece={setActivePieceId}
            onTogglePiece={togglePiece}
            onAddFullLook={handleAddFullLook}
          />
        </div>
      </div>
    </section>
  )
}

interface PiecesSidebarProps {
  look: LookItem
  activePieceId: string
  selectedPieceIds: string[]
  totalPrice: number
  addedFeedback: boolean
  onHoverPiece: (id: string) => void
  onTogglePiece: (id: string) => void
  onAddFullLook: (buttonEl: HTMLElement | null) => void
}

function PiecesSidebar({
  look,
  activePieceId,
  selectedPieceIds,
  totalPrice,
  addedFeedback,
  onHoverPiece,
  onTogglePiece,
  onAddFullLook,
}: PiecesSidebarProps) {
  return (
    <aside className="noolam-pieces-panel" aria-label="Look Pieces">
      {look.pieces.map((piece) => {
        const isSelected = selectedPieceIds.includes(piece.id)
        return (
          <div
            key={piece.id}
            className={`noolam-piece-row ${
              activePieceId === piece.id ? 'is-active' : ''
            }`}
            onMouseEnter={() => onHoverPiece(piece.id)}
            onClick={() => onHoverPiece(piece.id)}
          >
            <div className="noolam-piece-swatch">
              <PieceThumbnail
                category={piece.category}
                primaryColor={piece.swatchColor}
                accentColor={piece.accentColor}
              />
            </div>
            <div className="noolam-piece-meta">
              <p className="noolam-piece-name">{piece.name}</p>
              <p className="noolam-piece-price">{formatINR(piece.price)}</p>
            </div>
            <button
              type="button"
              className={`noolam-piece-toggle ${isSelected ? 'is-selected' : ''}`}
              aria-label={isSelected ? `Remove ${piece.name}` : `Add ${piece.name}`}
              onClick={(e) => {
                e.stopPropagation()
                onTogglePiece(piece.id)
              }}
            >
              {isSelected ? <Check size={13} /> : <Plus size={13} />}
            </button>
          </div>
        )
      })}

      <div className="noolam-pieces-footer">
        <div className="noolam-pieces-total-row">
          <span>Complete the look ({selectedPieceIds.length} pieces)</span>
          <span className="noolam-pieces-total-price">
            {formatINR(totalPrice)}
          </span>
        </div>

        <button
          type="button"
          className="noolam-add-look-btn"
          onClick={(e) => onAddFullLook(e.currentTarget)}
        >
          <ShoppingBag size={15} />
          <span>
            {addedFeedback ? 'Added to Bag!' : 'Add full look to bag'}
          </span>
        </button>
      </div>
    </aside>
  )
}
