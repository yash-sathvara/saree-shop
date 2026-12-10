import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import {
  RAIL_CATEGORIES,
  RAIL_ITEMS,
  type RailCategory,
  type RailItem,
} from '../../data/railItems'
import { GarmentHangerGraphic } from './GarmentHangerGraphic'
import '../../assets/css/TheRailSection.css'

gsap.registerPlugin(ScrollTrigger)

const SIZES = ['34', '36', '38', '40', '42']

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`

export function TheRailSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const rackRef = useRef<HTMLDivElement>(null)
  const centerGarmentRef = useRef<HTMLDivElement>(null)
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, dragged: false })
  const scrollTargetRef = useRef<number | null>(null)
  const { addToCartWithFlight } = useCart()

  const [activeCategory, setActiveCategory] =
    useState<RailCategory>('All pieces')
  const [spotlightIndex, setSpotlightIndex] = useState<number | null>(null)
  const [spotlightEntered, setSpotlightEntered] = useState(false)
  const [spotlightEntryOffset, setSpotlightEntryOffset] = useState(0)
  const categoryDirRef = useRef<1 | -1>(1)
  const hasMountedCategoryRef = useRef(false)
  const closeTimerRef = useRef<number | null>(null)
  const [viewSide, setViewSide] = useState<'FRONT' | 'BACK'>('FRONT')
  const [selectedSize, setSelectedSize] = useState('40')
  const [likedIds, setLikedIds] = useState<string[]>([])
  const [addedFeedback, setAddedFeedback] = useState(false)

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-rail-header'),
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

  const categoryCounts = useMemo(() => {
    const map = new Map<RailCategory, number>()
    map.set('All pieces', RAIL_ITEMS.length)
    for (const cat of RAIL_CATEGORIES) {
      if (cat === 'All pieces') continue
      map.set(
        cat,
        RAIL_ITEMS.filter((item) => item.tags.includes(cat)).length,
      )
    }
    return map
  }, [])

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All pieces'
        ? RAIL_ITEMS
        : RAIL_ITEMS.filter((item) => item.tags.includes(activeCategory)),
    [activeCategory],
  )

  const handleCloseSpotlight = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
    }
    setSpotlightEntered(false)
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      setSpotlightIndex(null)
    }, 420)
  }, [])

  const handleCategoryChange = (cat: RailCategory) => {
    if (cat === activeCategory) return
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    const prevIdx = RAIL_CATEGORIES.indexOf(activeCategory)
    const nextIdx = RAIL_CATEGORIES.indexOf(cat)
    categoryDirRef.current = nextIdx >= prevIdx ? 1 : -1
    setActiveCategory(cat)
    setSpotlightIndex(null)
    setSpotlightEntered(false)
    setViewSide('FRONT')
    setAddedFeedback(false)
  }

  const handleShiftSpotlight = (dir: -1 | 1) => {
    if (spotlightIndex === null) return
    setSpotlightIndex(
      (spotlightIndex + dir + filteredItems.length) % filteredItems.length,
    )
    setViewSide('FRONT')
    setAddedFeedback(false)
  }

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleAddToBag = (item: RailItem, buttonEl: HTMLElement | null) => {
    addToCartWithFlight({
      items: [
        {
          id: `${item.id}-${selectedSize}`,
          name: `${item.name} (${selectedSize})`,
          price: item.price,
          image: item.image,
          color: item.bodyColor,
        },
      ],
      sourceEl: centerGarmentRef.current ?? buttonEl,
      previewImage: item.image,
      previewColor: item.bodyColor,
    })
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1600)
  }

  const activeItem =
    spotlightIndex !== null ? filteredItems[spotlightIndex] : null

  const loopedRackItems = useMemo(() => {
    if (filteredItems.length <= 5) return filteredItems
    return [...filteredItems, ...filteredItems, ...filteredItems]
  }, [filteredItems])

  useEffect(() => {
    if (activeItem === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseSpotlight()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeItem, handleCloseSpotlight])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (spotlightIndex === null) return
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setSpotlightEntered(true)
      })
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [spotlightIndex])

  useEffect(() => {
    if (!hasMountedCategoryRef.current) {
      hasMountedCategoryRef.current = true
      return
    }
    const rack = rackRef.current
    if (!rack || filteredItems.length > 5) return
    const tween = gsap.fromTo(
      rack,
      { x: categoryDirRef.current * 420 },
      {
        x: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform',
      },
    )
    return () => {
      tween.kill()
    }
  }, [activeCategory, filteredItems.length])

  // Smooth inertia + infinite horizontal loop on the rail
  useEffect(() => {
    const rack = rackRef.current
    if (!rack) return

    const hasOverflow = rack.scrollWidth > rack.clientWidth + 2
    if (!hasOverflow) {
      scrollTargetRef.current = null
      return
    }

    const getSetWidth = () => rack.scrollWidth / 3
    const initSetW = getSetWidth()
    if (initSetW > 0) {
      if (hasMountedCategoryRef.current) {
        rack.scrollLeft = initSetW - categoryDirRef.current * 560
      } else {
        rack.scrollLeft = initSetW
      }
      scrollTargetRef.current = initSetW
    }

    let rafId = 0
    const tick = () => {
      const setW = getSetWidth()
      if (!dragStateRef.current.isDown && scrollTargetRef.current !== null && setW > 0) {
        const diff = scrollTargetRef.current - rack.scrollLeft
        if (Math.abs(diff) > 0.35) {
          rack.scrollLeft += diff * 0.14
        } else {
          rack.scrollLeft = scrollTargetRef.current
        }

        if (rack.scrollLeft < setW * 0.4) {
          rack.scrollLeft += setW
          scrollTargetRef.current += setW
        } else if (rack.scrollLeft >= setW * 1.6) {
          rack.scrollLeft -= setW
          scrollTargetRef.current -= setW
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }
    rafId = window.requestAnimationFrame(tick)

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (delta === 0) return

      e.preventDefault()
      if (scrollTargetRef.current === null) {
        scrollTargetRef.current = rack.scrollLeft
      }
      scrollTargetRef.current += delta * 1.15
    }

    rack.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.cancelAnimationFrame(rafId)
      rack.removeEventListener('wheel', onWheel)
    }
  }, [filteredItems.length])

  const getSpotlightStyle = (idx: number) => {
    if (spotlightIndex === null) return {}
    const total = filteredItems.length
    let offset = idx - spotlightIndex
    if (offset > total / 2) offset -= total
    if (offset < -total / 2) offset += total

    const abs = Math.abs(offset)

    if (!spotlightEntered && offset === 0) {
      return {
        transform: `translateX(${spotlightEntryOffset.toFixed(1)}px) scale(0.82)`,
        opacity: 1,
        zIndex: 20,
        filter: 'none',
        pointerEvents: 'auto' as const,
      }
    }

    const translateX = offset * 142
    const scale = offset === 0 ? 1.15 : Math.max(0.76, 0.88 - abs * 0.04)
    const opacity = abs > 4 ? 0 : offset === 0 ? 1 : Math.max(0.42, 0.78 - abs * 0.12)
    const blur = offset === 0 ? 0 : Math.min(6, 2.5 + abs * 1.1)

    return {
      transform: `translateX(${translateX}px) scale(${scale})`,
      opacity,
      zIndex: 20 - abs,
      filter: blur > 0 ? `blur(${blur}px)` : 'none',
      pointerEvents: (abs > 4 ? 'none' : 'auto') as 'none' | 'auto',
    }
  }

  return (
    <section id="the-rack" ref={sectionRef} className="noolam-rail-section">
      <div className="noolam-rail-header">
        <h2 className="noolam-rail-title">
          Every silk,{' '}
          <span className="noolam-rail-title-accent">on the rail.</span>
        </h2>

        <div className="noolam-rail-filters" role="tablist" aria-label="Garment categories">
          {RAIL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`noolam-rail-filter-pill ${activeCategory === cat ? 'is-active' : ''
                }`}
              onClick={() => handleCategoryChange(cat)}
            >
              <span>{cat}</span>
              <span className="noolam-rail-filter-count">
                {categoryCounts.get(cat) ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="noolam-rail-stage">
        <div className="noolam-rail-rod" aria-hidden="true" />

        <div
          ref={rackRef}
          className={`noolam-rail-rack ${
            filteredItems.length <= 5 ? 'is-centered' : ''
          }`}
          onMouseDown={(e) => {
            const rack = rackRef.current
            if (!rack) return
            dragStateRef.current = {
              isDown: true,
              startX: e.pageX,
              scrollLeft: rack.scrollLeft,
              dragged: false,
            }
          }}
          onMouseMove={(e) => {
            const rack = rackRef.current
            const drag = dragStateRef.current
            if (!rack || !drag.isDown) return
            const dx = e.pageX - drag.startX
            if (Math.abs(dx) > 5) drag.dragged = true
            const nextLeft = drag.scrollLeft - dx
            rack.scrollLeft = nextLeft
            scrollTargetRef.current = nextLeft
          }}
          onMouseUp={() => {
            dragStateRef.current.isDown = false
          }}
          onMouseLeave={() => {
            dragStateRef.current.isDown = false
          }}
        >
          {loopedRackItems.map((item, idx) => {
            const realIdx = idx % filteredItems.length
            return (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                className="noolam-rail-hanger-btn"
                onClick={(e) => {
                  if (dragStateRef.current.dragged) return
                  if (closeTimerRef.current !== null) {
                    window.clearTimeout(closeTimerRef.current)
                    closeTimerRef.current = null
                  }
                  const rect = e.currentTarget.getBoundingClientRect()
                  const offsetX =
                    rect.left + rect.width / 2 - window.innerWidth / 2
                  setSpotlightEntryOffset(offsetX)
                  setSpotlightEntered(false)
                  setSpotlightIndex(realIdx)
                  setViewSide('FRONT')
                  setAddedFeedback(false)
                }}
              >
                <GarmentHangerGraphic item={item} />
              </button>
            )
          })}
        </div>
      </div>

      {activeItem !== null && (
        <div
          className={`noolam-rail-spotlight-overlay ${
            spotlightEntered ? 'is-entered' : ''
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.name}
        >
          <button
            type="button"
            className="noolam-rail-close-btn"
            aria-label="Close garment details"
            onClick={handleCloseSpotlight}
          >
            <X size={18} />
          </button>

          <button
            type="button"
            className="noolam-rail-arrow is-prev"
            aria-label="Previous garment"
            onClick={() => handleShiftSpotlight(-1)}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            className="noolam-rail-arrow is-next"
            aria-label="Next garment"
            onClick={() => handleShiftSpotlight(1)}
          >
            <ChevronRight size={18} />
          </button>

          <div className="noolam-rail-spotlight-wrap">
            <div className="noolam-rail-rod is-full" aria-hidden="true" />

            <div className="noolam-rail-spotlight-row">
              {filteredItems.map((item, idx) => {
                const isCenter = idx === spotlightIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    style={getSpotlightStyle(idx)}
                    className={`noolam-rail-spotlight-item ${isCenter ? 'is-center' : ''
                      }`}
                    onClick={() => {
                      if (!isCenter) {
                        setSpotlightIndex(idx)
                        setViewSide('FRONT')
                        setAddedFeedback(false)
                      }
                    }}
                  >
                    <div ref={isCenter ? centerGarmentRef : undefined}>
                      <GarmentHangerGraphic
                        item={item}
                        view={isCenter ? viewSide : 'FRONT'}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="noolam-rail-details">
              <h3 className="noolam-rail-item-name">{activeItem.name}</h3>
              <p className="noolam-rail-item-price">
                {formatINR(activeItem.price)}
              </p>

              <div className="noolam-rail-toggle-row">
                {(['FRONT', 'BACK'] as const).map((side) => (
                  <button
                    key={side}
                    type="button"
                    className={`noolam-rail-view-btn ${viewSide === side ? 'is-active' : ''
                      }`}
                    onClick={() => setViewSide(side)}
                  >
                    {side}
                  </button>
                ))}
              </div>

              <div className="noolam-rail-sizes" aria-label="Sizes">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`noolam-rail-size-btn ${selectedSize === size ? 'is-active' : ''
                      }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div className="noolam-rail-actions">
                <button
                  type="button"
                  className="noolam-rail-add-btn"
                  onClick={(e) => handleAddToBag(activeItem, e.currentTarget)}
                >
                  {addedFeedback ? 'Added to bag' : 'Add to bag'}
                </button>

                <button
                  type="button"
                  className={`noolam-rail-wish-btn ${likedIds.includes(activeItem.id) ? 'is-liked' : ''
                    }`}
                  aria-label={`Save ${activeItem.name} to wishlist`}
                  onClick={() => toggleLike(activeItem.id)}
                >
                  <Heart
                    size={15}
                    fill={
                      likedIds.includes(activeItem.id) ? 'currentColor' : 'none'
                    }
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="noolam-rail-footer">
        EXPLORE THE COLLECTION · {filteredItems.length} PIECES
      </div>
    </section>
  )
}
