import { type FormEvent, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import '../../assets/css/ThreeSilksFooter.css'

const SHOP_LINKS = [
  { label: 'Silk sarees', href: '#the-rack' },
  { label: 'Half sarees', href: '#the-rack' },
  { label: 'Full-sleeve blouses', href: '#the-rack' },
  { label: 'Half-sleeve blouses', href: '#the-rack' },
]

const EXPLORE_LINKS = [
  { label: 'Our story', href: '#home' },
  { label: 'Craftsmanship', href: '#pick-a-silk' },
  { label: 'The lookbook', href: '#try-the-look' },
  { label: 'Bridal collection', href: '#bridal' },
]

const SUPPORT_LINKS = [
  { label: 'Contact us', href: '#the-weave' },
  { label: 'Shipping & delivery', href: '#the-weave' },
  { label: 'Returns & exchanges', href: '#the-weave' },
]

const LEGAL_LINKS = [
  { label: 'Terms & conditions', href: '#home' },
  { label: 'Privacy policy', href: '#home' },
]

export function FooterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="noolam-footer-wrap">
      <div className="noolam-footer-card">
        <span className="noolam-footer-stud is-left" aria-hidden="true" />
        <span className="noolam-footer-stud is-right" aria-hidden="true" />

        <div className="noolam-footer-top">
          <h2 className="noolam-footer-tagline">
            Woven with heritage.
            <br />
            Draped for <span className="noolam-footer-tagline-gold">today.</span>
          </h2>

          <a href="#home" className="noolam-footer-wordmark" aria-label="NOOLAM Home">
            NOOLAM
          </a>
        </div>

        <div className="noolam-footer-grid">
          <div className="noolam-footer-col">
            <h3 className="noolam-footer-heading">SHOP</h3>
            <ul className="noolam-footer-list">
              {SHOP_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="noolam-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="noolam-footer-col">
            <h3 className="noolam-footer-heading">EXPLORE</h3>
            <ul className="noolam-footer-list">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="noolam-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="noolam-footer-col">
            <h3 className="noolam-footer-heading">SUPPORT</h3>
            <ul className="noolam-footer-list">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="noolam-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="noolam-footer-col">
            <h3 className="noolam-footer-heading">LEGAL</h3>
            <ul className="noolam-footer-list">
              {LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="noolam-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="noolam-footer-newsletter">
            <h3 className="noolam-footer-heading">STAY UPDATED</h3>
            <p className="noolam-footer-news-copy">
              New collections, private previews and styling notes, delivered
              thoughtfully.
            </p>

            <form className="noolam-footer-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Your email address"
                className="noolam-footer-input"
              />
              <button type="submit" className="noolam-footer-submit">
                {subscribed ? 'Joined' : 'Join'}
              </button>
            </form>

            {subscribed && (
              <p className="noolam-footer-confirm">
                Thank you. Private preview notes will arrive in your inbox.
              </p>
            )}

            <button
              type="button"
              className="noolam-footer-backtop"
              onClick={scrollToTop}
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>

        <div className="noolam-footer-bottom">
          <span>© 2026 NOOLAM. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
