import { skills } from '../../data/skills'
import { techStack } from '../../data/profile'
import { Code, Server, Wrench } from '../../components/shared/Icons'
import Reveal from '../../components/shared/Reveal'
import SectionHeader from '../../components/shared/SectionHeader'

const iconMap = {
  code: Code,
  server: Server,
  wrench: Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="skills__watermark" aria-hidden="true">
        STACK
      </div>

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
              A full stack toolkit built over years of shipping real products. I care about clean architecture,
              thoughtful motion and interfaces that feel effortless on every screen.
            </p>
            <span className="skills__intro-meta">
              <i /> Always learning something new
            </span>
          </Reveal>
        </div>

        <div className="skills__grid">
          {skills.map((group, groupIndex) => {
            const Icon = iconMap[group.icon]
            return (
              <Reveal
                key={group.title}
                variant="up"
                delay={groupIndex * 120}
                className="skills__card"
              >
                <div className="skills__card-top">
                  <span className="skills__icon">
                    <Icon size={26} />
                  </span>
                  <span className="skills__number">{group.number}</span>
                </div>
                <h3 className="skills__title">{group.title}</h3>
                <p className="skills__desc">{group.description}</p>

                <ul className="skills__list">
                  {group.items.map((item, index) => (
                    <li className="skill" key={item.name}>
                      <div className="skill__row">
                        <span className="skill__name">{item.name}</span>
                        <span className="skill__value">{item.level}%</span>
                      </div>
                      <div className="skill__track">
                        <span
                          className="skill__fill"
                          style={{
                            '--level': item.level / 100,
                            '--bar-delay': `${180 + index * 90}ms`,
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="up" delay={120} className="skills__stack">
          <span className="skills__stack-label">My daily toolbox</span>
          <div className="skills__chips">
            {techStack.map((tech) => (
              <span className="tech-chip" key={tech}>
                <i>#</i>
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
