import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { REEL_STORIES, type ReelStoryItem } from '../../data/reels'
import '../../assets/css/SilkInMotionSection.css'

gsap.registerPlugin(ScrollTrigger)

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`

const CARD_GAP = 16
const getCardScale = (step: number) => Math.max(0.74, 1.04 - step * 0.085)
const getProjectedWidth = (step: number) =>
  220 * getCardScale(step) * Math.cos((step * 10 * Math.PI) / 180)

const computeCarouselStyle = (offset: number) => {
  const abs = Math.abs(offset)
  const fullSteps = Math.floor(abs)
  const frac = abs - fullSteps

  let dist = 0
  for (let k = 1; k <= fullSteps; k++) {
    dist += getProjectedWidth(k - 1) / 2 + CARD_GAP + getProjectedWidth(k) / 2
  }
  if (frac > 0) {
    dist +=
      frac *
      (getProjectedWidth(fullSteps) / 2 +
        CARD_GAP +
        getProjectedWidth(fullSteps + 1) / 2)
  }

  const translateX = (offset >= 0 ? 1 : -1) * dist
  const translateY = abs * 6
  const rotateY = offset * 10
  const scale = getCardScale(abs)
  const opacity = abs > 3.4 ? 0 : abs > 2.5 ? Math.max(0, 1 - (abs - 2.5) * 0.6) : 1

  return {
    transform: `translateX(${translateX.toFixed(1)}px) translateY(${translateY.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
    opacity: opacity.toFixed(3),
    zIndex: String(20 - Math.round(abs)),
    pointerEvents: abs > 3.2 ? 'none' : 'auto',
  }
}

export function SilkInMotionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const cardBtnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeCardRef = useRef<HTMLDivElement>(null)
  const cardVideoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const audioCtxRef = useRef<AudioContext | null>(null)
  const audioTimerRef = useRef<number | null>(null)
  const scrollPosRef = useRef({ current: 3, target: 3, lastWheelAt: 0 })

  const [centerIdx, setCenterIdx] = useState(3) // Start on Marina Morning (REEL 02)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [modalIdx, setModalIdx] = useState<number | null>(null)
  const [modalDir, setModalDir] = useState<1 | -1>(1)
  const [modalDuration, setModalDuration] = useState<number>(7)
  const [isMuted, setIsMuted] = useState(true)
  const [likedIds, setLikedIds] = useState<string[]>([])
  const [addedFeedback, setAddedFeedback] = useState(false)
  const { addToCartWithFlight } = useCart()

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-reels-header'),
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

  const activeModalReel = modalIdx !== null ? REEL_STORIES[modalIdx] : null

  // Gentle synthesized ambient audio while full-screen story modal is open
  useEffect(() => {
    const stopAudio = () => {
      if (audioTimerRef.current !== null) {
        window.clearInterval(audioTimerRef.current)
        audioTimerRef.current = null
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close()
        audioCtxRef.current = null
      }
    }

    if (!activeModalReel || isMuted) {
      stopAudio()
      return
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    audioCtxRef.current = ctx

    const playChime = (freq: number) => {
      if (ctx.state === 'suspended') {
        void ctx.resume()
      }
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      gain.gain.setValueAtTime(0.001, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.12)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.4)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 2.5)
    }

    playChime(activeModalReel.noteFreq)
    const scaleNotes = [1, 1.125, 1.25, 1.5, 1.667]
    let step = 0
    audioTimerRef.current = window.setInterval(() => {
      step = (step + 1) % scaleNotes.length
      playChime(activeModalReel.noteFreq * scaleNotes[step])
    }, 1800)

    return stopAudio
  }, [activeModalReel, isMuted])

  // Body scroll lock & Escape key in full-screen story modal
  useEffect(() => {
    if (modalIdx === null) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalIdx(null)
      if (e.key === 'ArrowRight') {
        setModalDir(1)
        setModalIdx((i) => (i === null ? null : (i + 1) % REEL_STORIES.length))
      }
      if (e.key === 'ArrowLeft') {
        setModalDir(-1)
        setModalIdx((i) =>
          i === null
            ? null
            : (i - 1 + REEL_STORIES.length) % REEL_STORIES.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [modalIdx])

  // Continuous inertia horizontal wheel scroll & rAF card positioning
  useEffect(() => {
    const el = carouselRef.current
    if (!el || modalIdx !== null) return

    const total = REEL_STORIES.length
    let rafId = 0

    const applyTransforms = (pos: number) => {
      for (let i = 0; i < total; i++) {
        const cardEl = cardBtnRefs.current[i]
        if (!cardEl) continue
        let offset = (((i - pos) % total) + total) % total
        if (offset > total / 2) offset -= total
        const style = computeCarouselStyle(offset)
        cardEl.style.transform = style.transform
        cardEl.style.opacity = style.opacity
        cardEl.style.zIndex = style.zIndex
        cardEl.style.pointerEvents = style.pointerEvents
      }
    }

    applyTransforms(scrollPosRef.current.current)

    const tick = () => {
      const state = scrollPosRef.current
      const now = performance.now()

      // After wheel stops, gently settle target to nearest card center
      if (
        now - state.lastWheelAt > 140 &&
        Math.abs(state.target - state.current) < 0.08
      ) {
        const snapped = Math.round(state.target)
        if (Math.abs(state.target - snapped) > 0.001) {
          state.target += (snapped - state.target) * 0.14
        } else {
          state.target = snapped
        }
      }

      const diff = state.target - state.current
      if (Math.abs(diff) > 0.0005) {
        state.current += diff * 0.11
      } else {
        state.current = state.target
      }

      applyTransforms(state.current)

      const nearest = ((Math.round(state.current) % total) + total) % total
      setCenterIdx((prev) => (prev === nearest ? prev : nearest))

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    const onWheel = (e: WheelEvent) => {
      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (delta === 0) return

      e.preventDefault()
      scrollPosRef.current.target += delta * 0.0045
      scrollPosRef.current.lastWheelAt = performance.now()
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.cancelAnimationFrame(rafId)
      el.removeEventListener('wheel', onWheel)
    }
  }, [modalIdx])

  const handleCardHover = (idx: number, isHovering: boolean) => {
    setHoveredIdx(isHovering ? idx : null)
    const vid = cardVideoRefs.current[idx]
    if (!vid) return
    if (isHovering) {
      vid.pause()
    } else {
      void vid.play()
    }
  }

  const shiftCarousel = (dir: -1 | 1) => {
    scrollPosRef.current.target = Math.round(scrollPosRef.current.target) + dir
  }

  const scrollToCard = (idx: number) => {
    const total = REEL_STORIES.length
    const cur = Math.round(scrollPosRef.current.target)
    let delta = (((idx - cur) % total) + total) % total
    if (delta > total / 2) delta -= total
    scrollPosRef.current.target = cur + delta
  }

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleAddReelToBag = (reel: ReelStoryItem) => {
    addToCartWithFlight({
      items: [
        {
          id: reel.id,
          name: reel.title,
          price: reel.price,
          image: reel.poster,
          color: reel.glowColor,
        },
      ],
      sourceEl: activeCardRef.current,
      previewImage: reel.poster,
      previewColor: reel.glowColor,
    })
    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1600)
  }

  const prevModalIdx =
    modalIdx !== null
      ? (modalIdx - 1 + REEL_STORIES.length) % REEL_STORIES.length
      : null
  const nextModalIdx =
    modalIdx !== null ? (modalIdx + 1) % REEL_STORIES.length : null

  return (
    <section id="the-reels" ref={sectionRef} className="noolam-reels-section">
      <div className="noolam-reels-header">
        <div>
          <div className="noolam-reels-eyebrow">THE MUSE REELS</div>
          <h2 className="noolam-reels-title">
            Silk, <span className="noolam-reels-title-accent">in motion.</span>
          </h2>
        </div>

        <div className="noolam-reels-header-right">
          <p className="noolam-reels-hint">
            Five drapes filmed the way they are lived in — brass looms, temple
            lanes, a morning by the sea. Tap the centre card to watch in full
            screen with music.
          </p>

          <div className="noolam-reels-nav-row">
            <button
              type="button"
              className="noolam-reels-nav-btn"
              aria-label="Previous reel"
              onClick={() => shiftCarousel(-1)}
            >
              <ChevronLeft size={15} />
            </button>
            <span className="noolam-reels-nav-pill">{centerIdx + 1}</span>
            <button
              type="button"
              className="noolam-reels-nav-btn"
              aria-label="Next reel"
              onClick={() => shiftCarousel(1)}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Curved Video Reel Carousel */}
      <div ref={carouselRef} className="noolam-reels-carousel">
        {REEL_STORIES.map((reel, idx) => {
          const isCenter = idx === centerIdx
          return (
            <button
              key={reel.id}
              ref={(el) => {
                cardBtnRefs.current[idx] = el
              }}
              type="button"
              className={`noolam-reel-thumb-card ${isCenter ? 'is-center' : ''}`}
              onMouseEnter={() => handleCardHover(idx, true)}
              onMouseLeave={() => handleCardHover(idx, false)}
              onClick={() => {
                if (isCenter) {
                  setModalIdx(idx)
                  setAddedFeedback(false)
                } else {
                  scrollToCard(idx)
                }
              }}
            >
              <video
                ref={(el) => {
                  cardVideoRefs.current[idx] = el
                }}
                src={reel.video}
                poster={reel.poster}
                className="noolam-reel-thumb-video"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="noolam-reel-thumb-scrim" />

              <div className="noolam-reel-card-top">
                <span className="noolam-reel-card-code">
                  <span className="noolam-reel-card-dot" />
                  {reel.reelCode}
                </span>
                <span>{reel.duration}</span>
              </div>

              <span className="noolam-reel-hover-badge" aria-hidden="true">
                <Pause
                  size={18}
                  fill="currentColor"
                  opacity={hoveredIdx === idx ? 1 : 0.9}
                />
              </span>

              <div className="noolam-reel-card-bottom">
                <span className="noolam-reel-card-cat">{reel.category}</span>
                <span className="noolam-reel-card-title">{reel.title}</span>
                <span className="noolam-reel-card-sub">{reel.subtitle}</span>
              </div>
            </button>
          )
        })}
      </div>

      {activeModalReel &&
        modalIdx !== null &&
        prevModalIdx !== null &&
        nextModalIdx !== null && (
          <div
            className="noolam-reel-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeModalReel.title}
          >
            <div
              className="noolam-reel-ambient-glow"
              style={{
                background: `radial-gradient(circle at 50% 48%, ${activeModalReel.glowColor} 0%, rgba(13, 7, 8, 0.94) 68%)`,
              }}
            />

            <div className="noolam-reel-stage">
              <button
                type="button"
                className="noolam-reel-side-card is-prev"
                onClick={() => {
                  setModalDir(-1)
                  setModalIdx(prevModalIdx)
                  setAddedFeedback(false)
                }}
              >
                <video
                  src={REEL_STORIES[prevModalIdx].video}
                  poster={REEL_STORIES[prevModalIdx].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <span className="noolam-reel-side-label">
                  {REEL_STORIES[prevModalIdx].title}
                </span>
              </button>

              <div
                key={activeModalReel.id}
                ref={activeCardRef}
                className={`noolam-reel-active-card ${
                  modalDir > 0 ? 'is-slide-next' : 'is-slide-prev'
                }`}
                style={
                  {
                    '--story-duration': `${modalDuration}s`,
                  } as React.CSSProperties
                }
              >
                <video
                  src={activeModalReel.video}
                  poster={activeModalReel.poster}
                  className="noolam-reel-active-video"
                  autoPlay
                  muted={isMuted}
                  playsInline
                  onLoadedMetadata={(e) => {
                    const dur = e.currentTarget.duration
                    if (Number.isFinite(dur) && dur > 0) {
                      setModalDuration(dur)
                    }
                  }}
                  onEnded={() => {
                    setModalDir(1)
                    setModalIdx((i) =>
                      i === null ? null : (i + 1) % REEL_STORIES.length,
                    )
                    setAddedFeedback(false)
                  }}
                />
                <div className="noolam-reel-active-scrim" />

                <div className="noolam-reel-top">
                  <div className="noolam-reel-progress-bars">
                    {REEL_STORIES.map((story, idx) => (
                      <span
                        key={story.id}
                        className={`noolam-reel-progress-bar ${idx < modalIdx
                            ? 'is-done'
                            : idx === modalIdx
                              ? 'is-active'
                              : ''
                          }`}
                      />
                    ))}
                  </div>

                  <div className="noolam-reel-header-row">
                    <div className="noolam-reel-brand">
                      <span className="noolam-reel-avatar">N</span>
                      <div>
                        <span className="noolam-reel-brand-name">noolam</span>
                        <span className="noolam-reel-brand-sub">
                          {activeModalReel.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="noolam-reel-controls">
                      <button
                        type="button"
                        className="noolam-reel-ctrl-btn"
                        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                        onClick={() => setIsMuted((m) => !m)}
                      >
                        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                      </button>
                      <button
                        type="button"
                        className="noolam-reel-ctrl-btn"
                        aria-label="Close reel"
                        onClick={() => setModalIdx(null)}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="noolam-reel-bottom">
                  <span className="noolam-reel-cat">
                    {activeModalReel.category}
                  </span>
                  <h3 className="noolam-reel-name">{activeModalReel.title}</h3>
                  <p className="noolam-reel-desc">
                    {activeModalReel.description}
                  </p>

                  <div className="noolam-reel-actions">
                    <span className="noolam-reel-price">
                      {formatINR(activeModalReel.price)}
                    </span>

                    <div className="noolam-reel-action-btns">
                      <button
                        type="button"
                        className="noolam-reel-bag-btn"
                        onClick={() => handleAddReelToBag(activeModalReel)}
                      >
                        {addedFeedback ? 'Added to bag' : 'Add to bag'}
                      </button>

                      <button
                        type="button"
                        className={`noolam-reel-heart-btn ${likedIds.includes(activeModalReel.id) ? 'is-liked' : ''
                          }`}
                        aria-label={`Save ${activeModalReel.title}`}
                        onClick={() => toggleLike(activeModalReel.id)}
                      >
                        <Heart
                          size={14}
                          fill={
                            likedIds.includes(activeModalReel.id)
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="noolam-reel-side-card is-next"
                onClick={() => {
                  setModalDir(1)
                  setModalIdx(nextModalIdx)
                  setAddedFeedback(false)
                }}
              >
                <video
                  src={REEL_STORIES[nextModalIdx].video}
                  poster={REEL_STORIES[nextModalIdx].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <span className="noolam-reel-side-label">
                  {REEL_STORIES[nextModalIdx].title}
                </span>
              </button>
            </div>

            <p className="noolam-reel-footer-hint">
              Tap side cards or arrow keys to skip · press Esc to close
            </p>
          </div>
        )}
    </section>
  )
}
