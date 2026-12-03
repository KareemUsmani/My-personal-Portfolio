import { useEffect, useState } from 'react'
import { navLinks } from '../../data/profile'
import Button from '../Button/Button'
import { ArrowRight, Close, Menu } from '../shared/Icons'
import useScroll from '../../hooks/useScroll'

export default function Header() {
  const scrollY = useScroll()
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    return () => document.body.classList.remove('is-locked')
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`header${scrollY > 24 ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
      <div className="header__inner container">
        <a href="#home" className="logo" aria-label="Kareem Ullah — home" onClick={() => setOpen(false)}>
          <img
            className="logo__image"
            src={open ? '/images/brand-logo-white.png' : '/images/brand-logo.png'}
            alt=""
          />
        </a>

        <nav className="nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav__link${active === link.href ? ' is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button as="a" href="#contact" className="header__cta" onClick={() => setOpen(false)}>
          Contact Me
          <ArrowRight size={18} />
        </Button>

        <button
          type="button"
          className="header__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close size={22} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`mobile-menu${open ? ' mobile-menu--open' : ''}`}>
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              style={{ '--i': index }}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu__num">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <Button as="a" href="#contact" className="mobile-menu__cta" onClick={() => setOpen(false)}>
          Let&apos;s Talk
          <ArrowRight size={18} />
        </Button>
        <p className="mobile-menu__note">Karachi, Pakistan · Available worldwide</p>
      </div>
    </header>
  )
}
