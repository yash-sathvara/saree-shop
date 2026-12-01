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

export function SilkInMotionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const activeCardRef = useRef<HTMLDivElement>(null)
  const cardVideoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const audioCtxRef = useRef<AudioContext | null>(null)
  const audioTimerRef = useRef<number | null>(null)

  const [centerIdx, setCenterIdx] = useState(3) // Start on Marina Morning (REEL 02)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [modalIdx, setModalIdx] = useState<number | null>(null)
  const [isMuted, setIsMuted] = useState(false)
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
        setModalIdx((i) => (i === null ? null : (i + 1) % REEL_STORIES.length))
      }
      if (e.key === 'ArrowLeft') {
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
    setCenterIdx((prev) => (prev + dir + REEL_STORIES.length) % REEL_STORIES.length)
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

  const getCarouselStyle = (idx: number) => {
    const total = REEL_STORIES.length
    let offset = idx - centerIdx
    if (offset > total / 2) offset -= total
    if (offset < -total / 2) offset += total

    const abs = Math.abs(offset)
    const translateX = offset * 252
    const translateY = abs * 10
    const rotateY = offset * -12
    const scale = Math.max(0.68, 1.04 - abs * 0.1)
    const opacity = abs > 3 ? 0 : Math.max(0.45, 1 - abs * 0.16)

    return {
      transform: `translateX(${translateX}px) translateY(${translateY}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: 20 - abs,
      pointerEvents: (abs > 3 ? 'none' : 'auto') as 'none' | 'auto',
    }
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
      <div className="noolam-reels-carousel">
        {REEL_STORIES.map((reel, idx) => {
          const isCenter = idx === centerIdx
          return (
            <button
              key={reel.id}
              type="button"
              style={getCarouselStyle(idx)}
              className={`noolam-reel-thumb-card ${isCenter ? 'is-center' : ''}`}
              onMouseEnter={() => handleCardHover(idx, true)}
              onMouseLeave={() => handleCardHover(idx, false)}
              onClick={() => {
                if (isCenter) {
                  setModalIdx(idx)
                  setAddedFeedback(false)
                } else {
                  setCenterIdx(idx)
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
                {hoveredIdx === idx ? (
                  <Pause size={18} fill="currentColor" />
                ) : (
                  <Pause size={18} fill="currentColor" />
                )}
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
                className="noolam-reel-side-card"
                onClick={() => {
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

              <div ref={activeCardRef} className="noolam-reel-active-card">
                <video
                  src={activeModalReel.video}
                  poster={activeModalReel.poster}
                  className="noolam-reel-active-video"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                />
                <div className="noolam-reel-active-scrim" />

                <div className="noolam-reel-top">
                  <div className="noolam-reel-progress-bars">
                    {REEL_STORIES.map((story, idx) => (
                      <span
                        key={story.id}
                        className={`noolam-reel-progress-bar ${
                          idx < modalIdx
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
                        className={`noolam-reel-heart-btn ${
                          likedIds.includes(activeModalReel.id) ? 'is-liked' : ''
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
                className="noolam-reel-side-card"
                onClick={() => {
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
