import { useState } from 'react'
import { skills } from '../../data/skills'
import { Code, Server, Wrench } from '../../components/shared/Icons'
import Counter from '../../components/shared/Counter'
import ParticleBackdrop from '../../components/shared/ParticleBackdrop'
import Reveal from '../../components/shared/Reveal'
import SectionHeader from '../../components/shared/SectionHeader'

const iconMap = {
  code: Code,
  server: Server,
  wrench: Wrench,
}

const averageLevel = (items) =>
  Math.round(items.reduce((total, item) => total + item.level, 0) / items.length)

function handleSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
}

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = skills[activeIndex] ?? skills[0]
  const ActiveIcon = iconMap[active.icon]
  const score = averageLevel(active.items)

  const handleTabKeyDown = (event) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()

    let next = activeIndex
    if (event.key === 'ArrowRight') next = (activeIndex + 1) % skills.length
    else if (event.key === 'ArrowLeft') next = (activeIndex - 1 + skills.length) % skills.length
    else if (event.key === 'Home') next = 0
    else next = skills.length - 1

    setActiveIndex(next)
    document.getElementById(`skills-tab-${next}`)?.focus()
  }

  return (
    <section id="skills" className="section skills">
      <ParticleBackdrop variant="light" density={0.9} />
      <div className="skills__watermark" aria-hidden="true">
        STACK
      </div>
      <div className="skills__aura" aria-hidden="true" />

      <div className="container">
        <div className="skills__head">
          <SectionHeader
            eyebrow="What I do"
            title={
              <>
                Skills &amp; <span className="text-red">Expertise</span>
              </>
            }
          />
          <Reveal variant="up" delay={140} className="skills__intro">
            <p>
              A full stack toolkit built over years of shipping real products. I care about clean
              architecture, thoughtful motion and interfaces that feel effortless on every screen.
            </p>
          </Reveal>
        </div>

        <Reveal
          variant="up"
          delay={100}
          className="skills__tabs"
          role="tablist"
          aria-label="Skill categories"
        >
          {skills.map((group, index) => {
            const Icon = iconMap[group.icon]
            const isActive = index === activeIndex

            return (
              <button
                key={group.title}
                id={`skills-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="skills-panel"
                tabIndex={isActive ? 0 : -1}
                className={`skills-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleTabKeyDown}
              >
                <span className="skills-tab__icon">
                  <Icon size={20} />
                </span>
                <span className="skills-tab__body">
                  <strong>{group.title}</strong>
                </span>
                <span className="skills-tab__score">{averageLevel(group.items)}%</span>
              </button>
            )
          })}
        </Reveal>

        <Reveal
          variant="up"
          delay={180}
          className="skills__stage"
          onPointerMove={handleSpotlight}
        >
          <div
            key={activeIndex}
            id="skills-panel"
            role="tabpanel"
            aria-labelledby={`skills-tab-${activeIndex}`}
            className="skills__panel"
          >
            <div className="skills__panel-intro">
              <span className="skills__ghost" aria-hidden="true">
                {active.number}
              </span>

              <div className="skills__panel-top">
                <span className="skills__icon">
                  <ActiveIcon size={26} />
                </span>

                <div
                  className="skills__meter"
                  role="img"
                  aria-label={`${active.title} overall proficiency ${score}%`}
                >
                  <svg viewBox="0 0 120 120" aria-hidden="true">
                    <circle className="skills__ring-track" cx="60" cy="60" r="52" />
                    <circle
                      className="skills__ring-fill"
                      cx="60"
                      cy="60"
                      r="52"
                      pathLength="100"
                      style={{ '--ring-offset': 100 - score }}
                    />
                  </svg>
                  <span className="skills__ring-value">
                    <Counter value={score} suffix="%" />
                  </span>
                </div>
              </div>

              <h3 className="skills__title">{active.title}</h3>
              <p className="skills__desc">{active.description}</p>

              <div className="skills__panel-meta">
                <span>
                  <strong>{active.items.length}</strong> core skills
                </span>
                <span>
                  <strong>{score}%</strong> average proficiency
                </span>
              </div>
            </div>

            <ul className="skills__list">
              {active.items.map((item, index) => (
                <li
                  className="skill"
                  key={item.name}
                  style={{ '--skill-delay': `${140 + index * 80}ms` }}
                >
                  <div className="skill__row">
                    <span className="skill__index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="skill__name">{item.name}</span>
                    <span className="skill__value">{item.level}%</span>
                  </div>
                  <div className="skill__track">
                    <span className="skill__fill" style={{ '--level': item.level / 100 }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
