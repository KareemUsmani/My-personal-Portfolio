import { profile, socials } from '../../data/profile'
import Button from '../../components/Button/Button'
import { socialIcons, ArrowRight, Asterisk, Download } from '../../components/shared/Icons'
import HeroBackground from './HeroBackground'

export default function Hero({ ready }) {
  return (
    <section id="home" className={`hero${ready ? ' hero--ready' : ''}`}>
      <div className="hero__aura" aria-hidden="true" />
      <HeroBackground />
      <div className="hero__stripes" aria-hidden="true" />

      <div className="hero__grid">
        <div className="hero__copy">
          <span className="hero__badge">
            <span>Hi, I&apos;m</span>
            <strong>{profile.name}</strong>
          </span>

          <h1 className="hero__title">
            <span className="hero__line">
              Full Stack
              <Asterisk className="hero__star" size={72} />
            </span>
            <span className="hero__line hero__line--red">Developer</span>
          </h1>

          <p className="hero__text">
            I build modern, fast and scalable web applications with{' '}
            <span>React</span>, <span>Three.js</span> and <span>Node.js</span>.
          </p>

          <div className="hero__actions">
            <Button as="a" href="#projects">
              View My Projects
              <ArrowRight size={18} />
            </Button>
            <Button as="a" variant="ghost" href="/kareem-ullah-cv.pdf" download>
              <Download size={18} />
              Download CV
            </Button>
          </div>

          <div className="hero__socials">
            {socials.map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="social-circle"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__block" aria-hidden="true">
            <span className="hero__block-line" />
            <span className="hero__block-watermark">01</span>
          </div>

          <div className="hero__side-note">
            <p>
              Code.
              <br />
              Create.
              <br />
              Innovate.
            </p>
            <span className="hero__side-rule" />
          </div>

          <div className="hero__circle" aria-hidden="true" />

          <div className="hero__photo">
            <img
              src="/images/hero-portrait.webp"
              alt="Kareem Ullah, full stack developer, in a black turtleneck"
              width="1000"
              height="1253"
            />
          </div>

          <div className="hero__photo-tag">
            <span className="hero__photo-tag-name">Kareem Ullah</span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about section">
        <span className="hero__scroll-line" />
        Scroll to explore
      </a>
    </section>
  )
}
