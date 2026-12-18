import { useState } from 'react'
import { projectFilters, projects } from '../../data/projects'
import Button from '../../components/Button/Button'
import { ArrowRight, ArrowUpRight, Github } from '../../components/shared/Icons'
import ParticleBackdrop from '../../components/shared/ParticleBackdrop'
import ProjectVisual from '../../components/shared/ProjectVisual'
import Reveal from '../../components/shared/Reveal'
import SectionHeader from '../../components/shared/SectionHeader'

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="projects" className="section projects">
      <ParticleBackdrop variant="light" density={1} />
      <div className="projects__bg-text" aria-hidden="true">
        WORK
      </div>

      <div className="container">
        <div className="projects__head">
          <SectionHeader
            eyebrow="Portfolio"
            title={
              <>
                Selected <span className="text-red">Projects</span>
              </>
            }
            description="A few things I've designed, engineered and shipped recently. Real products, real users, real deadlines."
          />

          <Reveal variant="up" delay={180} className="projects__filters">
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter${filter === item ? ' is-active' : ''}`}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
                <span className="filter__count">
                  {item === 'All'
                    ? projects.length
                    : projects.filter((project) => project.category === item).length}
                </span>
              </button>
            ))}
          </Reveal>
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.title}
              as="article"
              variant="up"
              delay={index * 100}
              className="project"
            >
              <div className="project__visual">
                <ProjectVisual
                  variant={project.visual}
                  image={project.image}
                  preview={project.preview}
                />
                <span className="project__open">
                  <ArrowUpRight size={20} />
                </span>
              </div>

              <div className="project__body">
                <div className="project__meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="project__title">
                  {project.title}
                  <ArrowUpRight size={22} className="project__title-arrow" />
                </h3>
                <p className="project__tagline">{project.tagline}</p>
                <p className="project__desc">{project.description}</p>

                <ul className="project__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <a
                  className="project__link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.title} live site`}
                >
                  <span>Visit live project</span>
                  <ArrowRight size={18} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" className="projects__footer">
          <p>
            More experiments and open source work live on my GitHub.
          </p>
          <Button as="a" variant="ghost" href="https://github.com/KareemUsmani" target="_blank" rel="noreferrer">
            <Github size={18} />
            View GitHub profile
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
