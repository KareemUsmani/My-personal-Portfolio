import { navLinks, socials } from '../../data/profile'
import { ArrowUp, Asterisk, socialIcons } from '../shared/Icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="#home" className="footer__brand" aria-label="Back to top">
            <img className="logo__image" src="/images/brand-logo-white.png" alt="" />
          </a>

          <p className="footer__tagline">
            Building fast, thoughtful
            <br />
            products for the web.
          </p>

          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials">
            {socials.map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <Icon size={17} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="footer__headline" aria-hidden="true">
          <span>KAREEM</span>
          <Asterisk size={28} />
        </div>

        <div className="footer__bottom">
          <p>
            © {year} Kareem Ullah. Designed &amp; built with
            <span className="text-red"> ♥ </span>
            in Pakistan.
          </p>
          <a href="#home" className="footer__top-link">
            Back to top
            <span>
              <ArrowUp size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
