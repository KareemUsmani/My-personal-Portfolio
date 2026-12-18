import Reveal from './Reveal'

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'start',
  light = false,
  dot = true,
  className = '',
}) {
  return (
    <div
      className={`section-header section-header--${align}${light ? ' section-header--light' : ''}${className ? ` ${className}` : ''}`}
    >
      <Reveal variant="up">
        <p className="eyebrow">
          {dot && <span className="eyebrow__dot" />}
          {eyebrow}
          <span className="eyebrow__line" />
        </p>
      </Reveal>
      <Reveal variant="up" delay={80}>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {description && (
        <Reveal variant="up" delay={160}>
          <p className="section-desc">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
