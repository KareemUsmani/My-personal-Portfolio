import { experience, education } from '../../data/experience'
import Button from '../../components/Button/Button'
import { ArrowRight, Check, Download } from '../../components/shared/Icons'
import ParticleBackdrop from '../../components/shared/ParticleBackdrop'
import Reveal from '../../components/shared/Reveal'
import SectionHeader from '../../components/shared/SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <ParticleBackdrop variant="light" density={0.9} />
      <div className="container">
        <div className="experience__head">
          <SectionHeader
            eyebrow="My journey"
            dot={false}
            title={
              <>
                Experience &amp; <span className="text-red">Education</span>
              </>
            }
            description="Years of building products with teams and clients — and the learning that keeps it moving forward."
          />
          <Reveal variant="up" delay={150} className="experience__years">
            <span className="experience__years-value">2+</span>
            <span className="experience__years-label">
              Years crafting
              <br />
              for the web
            </span>
          </Reveal>
        </div>

        <div className="experience__grid">
          <div className="timeline">
            {experience.map((item, index) => (
              <Reveal key={item.role} variant="up" delay={index * 90} className="timeline__item">
                <span className="timeline__dot" aria-hidden="true" />
                <div className="timeline__card">
                  <div className="timeline__meta">
                    <span className="timeline__period">{item.period}</span>
                    <span className="timeline__type">{item.type}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <p className="timeline__company">
                    {item.company}
                    <span> / </span>
                    <em>{item.location}</em>
                  </p>
                  <p className="timeline__desc">{item.description}</p>
                  <ul className="timeline__list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check size={14} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {item.platforms && <p className="timeline__platforms">{item.platforms}</p>}
                </div>
              </Reveal>
            ))}
          </div>

          <aside className="experience__side">
            <Reveal variant="right" delay={120} className="education">
              <p className="eyebrow">
                <span className="eyebrow__dot" />
                Education
              </p>
              <ul className="education__list">
                {education.map((item) => (
                  <li key={item.title} className="education__item">
                    <span className="education__period">{item.period}</span>
                    <strong>{item.title}</strong>
                    <span>{item.place}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="right" delay={240} className="experience__cta">
              <span className="experience__cta-star">✳</span>
              <h3>
                Curious About
                <br />
                the Full Story?
              </h3>
              <p>
                Want to know more about my skills, experience, and projects? Download my CV to
                explore my journey, or let&apos;s connect and discuss what we can build together.
              </p>
              <Button as="a" variant="light" href="/kareem-ullah-cv.pdf" download>
                <Download size={18} />
                Download CV
              </Button>
              <a href="#contact" className="experience__cta-link">
                Start a conversation
                <ArrowRight size={16} />
              </a>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  )
}
