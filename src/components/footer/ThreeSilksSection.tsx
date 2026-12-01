import { useEffect, useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X } from 'lucide-react'
import { THREE_SILK_SWATCHES, type ThreeSilkSwatch } from '../../data/threeSilks'
import '../../assets/css/ThreeSilksFooter.css'
import { WeaveRibbonEngine } from './weaveRibbonEngine'

gsap.registerPlugin(ScrollTrigger)

const ROMAN_SLOTS = ['I', 'II', 'III'] as const

const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

export function ThreeSilksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<WeaveRibbonEngine | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [hoveredSwatch, setHoveredSwatch] = useState<ThreeSilkSwatch | null>(null)
  const [addedFeedback, setAddedFeedback] = useState(false)
  const [isWeaving, setIsWeaving] = useState(false)

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-weave-header'),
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

  const selectedSwatches = useMemo(
    () =>
      selectedIds
        .map((id) => THREE_SILK_SWATCHES.find((s) => s.id === id))
        .filter((s): s is ThreeSilkSwatch => Boolean(s)),
    [selectedIds],
  )

  // Canvas ribbon engine: create once, destroy on unmount
  useEffect(() => {
    if (!canvasRef.current) return
    const engine = new WeaveRibbonEngine(canvasRef.current)
    engineRef.current = engine
    engine.preload(
      THREE_SILK_SWATCHES.map((s) => ({
        id: s.id,
        image: s.image,
        color: s.strandPrimary,
      })),
    )
    return () => {
      engine.destroy()
      engineRef.current = null
    }
  }, [])

  // Keep the ribbons in sync with the picked silks (order = slot I, II, III)
  useEffect(() => {
    engineRef.current?.setSelection(
      selectedSwatches.map((s) => ({
        id: s.id,
        image: s.image,
        color: s.strandPrimary,
      })),
    )
  }, [selectedSwatches])

  const toggleSwatch = (id: string) => {
    if (isWeaving) return
    setAddedFeedback(false)
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id]
      }
      return [...prev, id]
    })
  }

  const removeSlot = (id: string) => {
    if (isWeaving) return
    setAddedFeedback(false)
    setSelectedIds((prev) => prev.filter((item) => item !== id))
  }

  const subtotal = selectedSwatches.reduce((sum, s) => sum + s.price, 0)
  const hasThreeDiscount = selectedSwatches.length === 3
  const finalTotal = hasThreeDiscount ? Math.round(subtotal * 0.9) : subtotal

  const statusHeading = (() => {
    if (hoveredSwatch) return hoveredSwatch.name
    if (selectedSwatches.length === 0) return 'Choose a silk to weave it in'
    if (selectedSwatches.length === 3) return 'Woven as one'
    return selectedSwatches[selectedSwatches.length - 1].name
  })()

  const statusPriceNote = (() => {
    if (hoveredSwatch) return formatINR(hoveredSwatch.price)
    if (selectedSwatches.length > 0 && selectedSwatches.length < 3) {
      return formatINR(selectedSwatches[selectedSwatches.length - 1].price)
    }
    return null
  })()

  const handleAddWeaveToBag = () => {
    const engine = engineRef.current
    if (selectedSwatches.length < 3 || isWeaving || !engine) return

    setIsWeaving(true)
    // Weave plays for 3 seconds, then the silks reset to unselected
    engine.playWeave(3).then(() => {
      setSelectedIds([])
      setIsWeaving(false)
      setAddedFeedback(true)
      window.setTimeout(() => setAddedFeedback(false), 1800)
    })
  }

  return (
    <section id="the-weave" ref={sectionRef} className="noolam-weave-section">
      <div className="noolam-weave-top-bar">
        <span className="noolam-weave-kicker">Seer Varisai</span>
      </div>

      <div className="noolam-weave-header">
        <p className="noolam-weave-eyebrow">Any three silks, 10% off</p>
        <h2 className="noolam-weave-title">
          Three silks,{' '}
          <span className="noolam-weave-title-accent">one weave.</span>
        </h2>
      </div>

      <div className="noolam-weave-stage" aria-hidden="true">
        <canvas ref={canvasRef} className="noolam-weave-canvas" />
      </div>

      <div className="noolam-weave-controls">
        {/* Left: I, II, III Thread Slots */}
        <div className="noolam-weave-slots">
          {ROMAN_SLOTS.map((roman, slotIdx) => {
            const swatch = selectedSwatches[slotIdx]
            return (
              <div
                key={roman}
                className={`noolam-weave-slot ${swatch ? 'is-filled' : ''}`}
              >
                <span className="noolam-weave-slot-num">{roman}</span>
                <span className="noolam-weave-slot-label">
                  {swatch ? swatch.name : 'A thread, waiting'}
                </span>
                {swatch && (
                  <button
                    type="button"
                    className="noolam-weave-slot-remove"
                    aria-label={`Remove ${swatch.name}`}
                    disabled={isWeaving}
                    onClick={() => removeSlot(swatch.id)}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Center: Status + 10 Swatch Circles */}
        <div className="noolam-weave-palette-col">
          <div className="noolam-weave-status" aria-live="polite">
            <span className="noolam-weave-status-title">{statusHeading}</span>
            {statusPriceNote && (
              <span className="noolam-weave-status-price">{statusPriceNote}</span>
            )}
          </div>

          <div className="noolam-weave-swatches" role="group" aria-label="Select up to three silks">
            {THREE_SILK_SWATCHES.map((swatch) => {
              const slotIndex = selectedIds.indexOf(swatch.id)
              const isSelected = slotIndex !== -1
              const isDimmed = !isSelected && selectedIds.length === 3
              return (
                <button
                  key={swatch.id}
                  type="button"
                  className={`noolam-weave-swatch-btn ${isSelected ? 'is-selected' : ''
                    } ${isDimmed ? 'is-dimmed' : ''}`}
                  style={{
                    backgroundColor: swatch.strandPrimary,
                    backgroundImage: `url(${swatch.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center 25%',
                  }}
                  aria-label={`${swatch.name} (${formatINR(swatch.price)})`}
                  aria-pressed={isSelected}
                  disabled={isWeaving}
                  onMouseEnter={() => setHoveredSwatch(swatch)}
                  onMouseLeave={() => setHoveredSwatch(null)}
                  onClick={() => toggleSwatch(swatch.id)}
                >
                  {isSelected && (
                    <span className="noolam-weave-swatch-badge">
                      {ROMAN_SLOTS[slotIndex]}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Pricing & Add to Bag CTA */}
        <div className="noolam-weave-checkout">
          <div className="noolam-weave-price-row">
            {hasThreeDiscount && (
              <span className="noolam-weave-subtotal">{formatINR(subtotal)}</span>
            )}
            <span className="noolam-weave-total">{formatINR(finalTotal)}</span>
          </div>

          <button
            type="button"
            className="noolam-weave-bag-btn"
            disabled={selectedSwatches.length < 3 || isWeaving}
            onClick={handleAddWeaveToBag}
          >
            {isWeaving
              ? 'Weaving…'
              : addedFeedback
                ? 'Added to bag'
                : 'Add the weave to bag'}
          </button>
        </div>
      </div>
    </section>
  )
}