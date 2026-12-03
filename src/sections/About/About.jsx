import { aboutCards, stats } from '../../data/profile'
import { ArrowUpRight, Bolt, Code, Diamond } from '../../components/shared/Icons'
import Counter from '../../components/shared/Counter'
import Reveal from '../../components/shared/Reveal'
import SectionHeader from '../../components/shared/SectionHeader'

const iconMap = {
  code: Code,
  bolt: Bolt,
  diamond: Diamond,
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about__stripes" aria-hidden="true" />
      <div className="about__bg-text" aria-hidden="true">
        ABOUT
      </div>

      <div className="container">
        <span className="about__vertical" aria-hidden="true">
          <i />
          About me
        </span>

        <div className="about__grid">
          <Reveal variant="left" className="about__media">
            <div className="about__dots" aria-hidden="true" />
            <div className="about__block" aria-hidden="true" />
            <div className="about__frame">
              <img
                src="/images/person-1.png"
                alt="Portrait of Kareem Ullah"
                width="1145"
                height="1374"
                loading="lazy"
              />
              <div className="about__frame-footer">
                <span>Kareem Ullah</span>
                <span>©2026</span>
              </div>
            </div>
            <div className="about__experience-badge">
              <strong>3+</strong>
              <span>
                Years of
                <br />
                experience
              </span>
            </div>
          </Reveal>

          <div className="about__content">
            <SectionHeader
              eyebrow="About me"
              title={
                <>
                  Passionate Developer
                  <br />
                  Who Loves to <span className="text-red">Build.</span>
                </>
              }
            />

            <Reveal variant="up" delay={120}>
              <p className="about__text">
                I&apos;m <strong>Kareem Ullah</strong>, an <strong className="text-red">AI Powered</strong> Full Stack
                Developer from Pakistan. I specialize in the MERN stack and enjoy turning ideas into real-world web
                applications — from pixel perfect interfaces to the APIs that power them.
              </p>
            </Reveal>

            <div className="about__bottom">
              <div className="about__cards">
                {aboutCards.map((card, index) => {
                  const Icon = iconMap[card.icon]
                  return (
                    <Reveal
                      key={card.title}
                      variant="up"
                      delay={180 + index * 100}
                      className="about__card"
                    >
                      <span className="about__card-icon">
                        <Icon size={26} />
                      </span>
                      <h3>
                        {card.title}
                        <br />
                        {card.text}
                      </h3>
                      <ArrowUpRight className="about__card-arrow" size={18} />
                    </Reveal>
                  )
                })}
              </div>

              <Reveal variant="right" delay={320} className="about__sign">
                <span className="about__signature">Kareem Ullah</span>
                <span className="about__sign-rule" />
                <span className="about__sign-role">Full Stack Developer</span>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="about__stats">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} variant="up" delay={index * 90} className="about__stat">
              <span className="about__stat-value">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="about__stat-label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
