import { useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import banarasiHeirloomsImg from '../../assets/images/moods/banarasi-heirlooms.jpg'
import bridalClanImg from '../../assets/images/moods/bridal-clan.jpg'
import festiveRadianceImg from '../../assets/images/moods/festive-radiance.jpg'
import kanchipuramIconsImg from '../../assets/images/moods/kanchipuram-icons.jpg'
import weddingEditImg from '../../assets/images/moods/wedding-edit.jpg'
import zariSignaturesImg from '../../assets/images/moods/zari-signatures.jpg'
import ivoryElephantImg from '../../assets/images/looks/ivory-elephant.png'
import royalCobaltImg from '../../assets/images/looks/royal-cobalt.png'
import drapeVideo from '../../assets/videos/section_videos/6-card-video-section.mp4'
import '../../assets/css/FeelTheDrapeSection.css'

gsap.registerPlugin(ScrollTrigger)

const LEFT_COLUMN_IMAGES = [
  { src: bridalClanImg, alt: 'Bridal Kanjivaram Silk Trio' },
  { src: zariSignaturesImg, alt: 'Emerald Zari Signature Portrait' },
  { src: weddingEditImg, alt: 'Crimson Wedding Edit Drape' },
  { src: festiveRadianceImg, alt: 'Festive Marigold Silk' },
]

const RIGHT_COLUMN_IMAGES = [
  { src: kanchipuramIconsImg, alt: 'Kanchipuram Icons Magenta Silk' },
  { src: banarasiHeirloomsImg, alt: 'Banarasi Heirloom Brocade' },
  { src: ivoryElephantImg, alt: 'Ivory Elephant Zari Drape' },
  { src: royalCobaltImg, alt: 'Royal Cobalt Temple Silk' },
]

export function FeelTheDrapeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useGSAP(
    () => {
      if (!sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('.noolam-drape-center'),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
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

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const tryPlayWithSound = () => {
      video.muted = false
      video.play().catch(() => {
        // Fallback if browser blocks unmuted autoplay before first gesture
        video.muted = true
        void video.play()
      })
    }

    tryPlayWithSound()

    const unlockSound = () => {
      if (video.muted) {
        video.muted = false
        void video.play()
      }
    }

    window.addEventListener('pointerdown', unlockSound, { once: true })
    return () => window.removeEventListener('pointerdown', unlockSound)
  }, [])

  return (
    <section
      id="feel-the-drape"
      ref={sectionRef}
      className="noolam-drape-section"
    >
      <div className="noolam-drape-grid">
        {/* Left Auto-Scrolling Upward Column */}
        <div className="noolam-drape-col" aria-hidden="true">
          <div className="noolam-drape-col-track is-up">
            {[...LEFT_COLUMN_IMAGES, ...LEFT_COLUMN_IMAGES].map((item, idx) => (
              <div key={`left-${idx}`} className="noolam-drape-thumb">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* Center Video Showcase */}
        <div className="noolam-drape-center">
          <div className="noolam-drape-eyebrow">THE MUSE FILM</div>
          <h2 className="noolam-drape-title">
            Feel the <span className="noolam-drape-title-accent">drape</span>
          </h2>

          <div className="noolam-drape-video-card">
            <video
              ref={videoRef}
              src={drapeVideo}
              className="noolam-drape-video"
              autoPlay
              loop
              playsInline
            />
          </div>

          <div className="noolam-drape-cta-wrap">
            <a href="#the-rack" className="noolam-drape-cta">
              <span>Purchase this Collection</span>
              <span className="noolam-drape-cta-circle" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2.3} />
              </span>
            </a>
          </div>
        </div>

        {/* Right Auto-Scrolling Downward Column */}
        <div className="noolam-drape-col" aria-hidden="true">
          <div className="noolam-drape-col-track is-down">
            {[...RIGHT_COLUMN_IMAGES, ...RIGHT_COLUMN_IMAGES].map((item, idx) => (
              <div key={`right-${idx}`} className="noolam-drape-thumb">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="noolam-drape-caption">
        Five drapes filmed the way they are lived in — lamp to dusk.
      </p>
    </section>
  )
}
