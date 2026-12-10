import { useCallback, useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import curtainBanner from '../../assets/images/hero-banners.jpg'
import '../../assets/css/HeroSection.css'

gsap.registerPlugin(ScrollTrigger)

const FRAME_MODULES = import.meta.glob<string>(
  '../../assets/images/hero-frames/frame_*.webp',
  { eager: true, import: 'default' },
)

const FRAME_URLS = Object.keys(FRAME_MODULES)
  .sort()
  .map((key) => FRAME_MODULES[key])

const TOTAL_FRAMES = FRAME_URLS.length || 175

const getFrameUrl = (index: number) => FRAME_URLS[index] ?? ''

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  )
  const currentFrameRef = useRef(0)

  const curtainRef = useRef<HTMLDivElement>(null)
  const curtainImgRef = useRef<HTMLImageElement>(null)
  const silkTrailRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)

  const heroCopyRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctasRef = useRef<HTMLDivElement>(null)

  const storyLoomRef = useRef<HTMLDivElement>(null)
  const storyDrapeRef = useRef<HTMLDivElement>(null)
  const storyHeritageRef = useRef<HTMLDivElement>(null)

  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIdx)))
    currentFrameRef.current = clamped

    // Use requested frame or fall back to nearest loaded frame
    let img = framesRef.current[clamped]
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = framesRef.current[clamped - offset]
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev
          break
        }
        const next = framesRef.current[clamped + offset]
        if (next && next.complete && next.naturalWidth > 0) {
          img = next
          break
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return

    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth
    const ih = img.naturalHeight

    // Object-fit: cover projection onto the HiDPI canvas
    const scale = Math.max(cw / iw, ch / ih)
    const dw = iw * scale
    const dh = ih * scale
    const dx = (cw - dw) * 0.5
    const dy = (ch - dh) * 0.5

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, dx, dy, dw, dh)
  }, [])

  // Preload all extracted WebP frames & keep canvas sized cleanly
  useEffect(() => {
    let cancelled = false

    const syncCanvasSize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const targetW = Math.max(1, Math.round(rect.width * dpr))
      const targetH = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      drawFrame(currentFrameRef.current)
    }

    syncCanvasSize()
    window.addEventListener('resize', syncCanvasSize)

    const loadFrame = (i: number) => {
      const img = new Image()
      img.decoding = 'async'
      img.src = getFrameUrl(i)
      img.onload = () => {
        if (cancelled) return
        framesRef.current[i] = img
        if (i === 0 || i === currentFrameRef.current) {
          drawFrame(currentFrameRef.current)
        }
      }
    }

    // Load frame 0 immediately, then batch preload the rest
    loadFrame(0)
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      loadFrame(i)
    }

    return () => {
      cancelled = true
      window.removeEventListener('resize', syncCanvasSize)
    }
  }, [drawFrame])

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const navbarEl = document.querySelector('.noolam-nav-wrapper')
      const frameProxy = { frame: 0 }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=420%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onLeave: () => {
            if (navbarEl) {
              gsap.to(navbarEl, {
                opacity: 1,
                y: 0,
                pointerEvents: 'auto',
                duration: 0.35,
                ease: 'power2.out',
              })
            }
          },
          onEnterBack: () => {
            if (navbarEl) {
              gsap.to(navbarEl, {
                opacity: 0,
                y: -20,
                pointerEvents: 'none',
                duration: 0.25,
                ease: 'power2.in',
              })
            }
          },
        },
      })

      gsap.set(curtainRef.current, {
        yPercent: 0,
        borderBottomLeftRadius: '0% 0%',
        borderBottomRightRadius: '0% 0%',
      })
      gsap.set(curtainImgRef.current, { scale: 1.02 })
      gsap.set(
        [storyLoomRef.current, storyDrapeRef.current, storyHeritageRef.current],
        {
          opacity: 0,
          y: 20,
        },
      )

      // Beat 1 (0.00 -> 0.28): Silk Curtain Lifts Upward -> Hero Copy
      tl.to(
        scrollHintRef.current,
        { opacity: 0, y: 12, duration: 0.06, ease: 'power1.out' },
        0,
      )
        .to(
          curtainImgRef.current,
          { scale: 1.08, duration: 0.2, ease: 'power1.inOut' },
          0,
        )
        .to(
          curtainRef.current,
          {
            yPercent: -112,
            borderBottomLeftRadius: '50% 24%',
            borderBottomRightRadius: '50% 24%',
            duration: 0.22,
            ease: 'power2.inOut',
          },
          0.02,
        )
        .fromTo(
          silkTrailRef.current,
          { opacity: 0, yPercent: 25 },
          { opacity: 0.85, yPercent: -10, duration: 0.1, ease: 'power1.out' },
          0.06,
        )
        .to(
          silkTrailRef.current,
          { opacity: 0, yPercent: -65, duration: 0.12, ease: 'power2.in' },
          0.16,
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' },
          0.12,
        )
        .fromTo(
          [eyebrowRef.current, subtitleRef.current, ctasRef.current],
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.12,
            stagger: 0.03,
            ease: 'power2.out',
          },
          0.18,
        )

      // Scrub all frames of Hero-video-new.mp4 across the showroom walkthrough & seating
      tl.to(
        frameProxy,
        {
          frame: TOTAL_FRAMES - 1,
          duration: 0.9,
          ease: 'none',
          onUpdate: () => {
            drawFrame(frameProxy.frame)
          },
        },
        0.1,
      )

      // Fade out hero copy + navbar as the camera advances into the showroom
      tl.to(
        heroCopyRef.current,
        { opacity: 0, y: -24, duration: 0.09, ease: 'power2.in' },
        0.34,
      )
      if (navbarEl) {
        tl.to(
          navbarEl,
          {
            opacity: 0,
            y: -20,
            pointerEvents: 'none',
            duration: 0.09,
            ease: 'power2.in',
          },
          0.34,
        )
      }

      // Story Beat Captions synced to Hero-video-new.mp4 progression
      tl.to(
        storyLoomRef.current,
        { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
        0.4,
      )
        .to(
          storyLoomRef.current,
          { opacity: 0, y: -12, duration: 0.06, ease: 'power2.in' },
          0.54,
        )
        .to(
          storyDrapeRef.current,
          { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
          0.6,
        )
        .to(
          storyDrapeRef.current,
          { opacity: 0, y: -12, duration: 0.06, ease: 'power2.in' },
          0.76,
        )
        .to(
          storyHeritageRef.current,
          { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' },
          0.84,
        )
    },
    { scope: sectionRef },
  )

  return (
    <section id="home" ref={sectionRef} className="noolam-hero">
      {/* Layer 1: HTML Canvas Frame Scrubber (Hero-video-new.mp4 frames) */}
      <canvas
        ref={canvasRef}
        className="noolam-hero-canvas"
        aria-label="NOOLAM Kanchipuram Silk Saree Boutique Showroom"
      />
      <div className="noolam-hero-scrim" />

      {/* Layer 2: Initial Hero Copy & CTAs */}
      <div ref={heroCopyRef} className="noolam-hero-content">
        <div ref={eyebrowRef} className="noolam-hero-eyebrow">
          <span className="noolam-hero-eyebrow-dot" aria-hidden="true">
            ✦
          </span>
          <span>KANCHIPURAM · PURE ZARI · HANDWOVEN SILK</span>
        </div>

        <h1 ref={titleRef} className="noolam-hero-title">
          Woven for the Divine.
        </h1>

        <p ref={subtitleRef} className="noolam-hero-subtitle">
          NOOLAM brings the temple looms of Kanchipuram home: Kanjivaram silk in
          heritage colours, bordered in real zari and finished by hand.
        </p>

        <div ref={ctasRef} className="noolam-hero-ctas">
          <a href="#try-the-look" className="noolam-btn-primary">
            <span>Try the Look</span>
            <span className="noolam-btn-primary-circle" aria-hidden="true">
              <ArrowUpRight size={16} strokeWidth={2.3} />
            </span>
          </a>

          <a href="#the-rack" className="noolam-btn-secondary">
            <span>Browse the Rack</span>
            <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Layer 2.5: Story Captions */}
      <div ref={storyLoomRef} className="noolam-story-caption is-right">
        <span className="noolam-story-tag">01 · THE LOOM</span>
        <h2 className="noolam-story-heading">
          Woven by hand, thread by thread.
        </h2>
        <p className="noolam-story-body">
          Each saree spends weeks on a Kanchipuram pit loom.
        </p>
      </div>

      <div ref={storyDrapeRef} className="noolam-story-caption is-right">
        <span className="noolam-story-tag">03 · THE DRAPE</span>
        <h2 className="noolam-story-heading">Made to move with you.</h2>
        <p className="noolam-story-body">
          Heavy enough to fall true, soft enough to live in.
        </p>
      </div>

      <div ref={storyHeritageRef} className="noolam-story-caption is-left">
        <span className="noolam-story-tag">04 · THE HERITAGE</span>
        <h2 className="noolam-story-heading">
          An heirloom from the first fold.
        </h2>
        <p className="noolam-story-body">
          Worn once, kept for generations.
        </p>
      </div>

      <div className="noolam-floating-badge" aria-hidden="true">
        N
      </div>

      {/* Translucent Silk Wave Trail */}
      <div ref={silkTrailRef} className="noolam-silk-wave-trail" aria-hidden="true" />

      {/* Layer 4: Scroll-Controlled Silk Curtain (hero-banners.jpg) */}
      <div ref={curtainRef} className="noolam-curtain-layer" aria-hidden="true">
        <img
          ref={curtainImgRef}
          src={curtainBanner}
          alt=""
          className="noolam-curtain-img"
        />
        <div className="noolam-curtain-vignette" />
        <div className="noolam-curtain-gold-hem" />
      </div>

      <div ref={scrollHintRef} className="noolam-scroll-hint" aria-hidden="true">
        <span>Scroll to unveil</span>
        <ChevronDown size={15} />
      </div>
    </section>
  )
}
