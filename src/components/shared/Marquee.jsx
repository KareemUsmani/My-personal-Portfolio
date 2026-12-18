import { Asterisk } from './Icons'

export default function Marquee({
  items = [],
  speed = 30,
  reverse = false,
  variant = 'red',
}) {
  const repeats = Math.max(2, Math.ceil(16 / Math.max(items.length, 1)))
  const row = Array.from({ length: repeats }, () => items).flat()

  return (
    <div className={`marquee marquee--${variant}${reverse ? ' marquee--reverse' : ''}`} aria-hidden="true">
      <div className="marquee__track" style={{ '--marquee-speed': `${speed}s` }}>
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {row.map((item, index) => (
              <span className="marquee__item" key={`${group}-${index}`}>
                {item}
                <Asterisk size={18} className="marquee__star" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
