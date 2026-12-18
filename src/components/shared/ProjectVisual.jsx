function Chrome({ label = 'preview' }) {
  return (
    <div className="mock__chrome">
      <span className="mock__dots">
        <i />
        <i />
        <i />
      </span>
      <span className="mock__url">{label}</span>
      <span className="mock__chrome-pill" />
    </div>
  )
}

export default function ProjectVisual({ variant, image, preview }) {
  if (image) {
    return (
      <div className="mock mock--shot">
        <Chrome label={preview || 'live preview'} />
        <img className="mock__shot" src={image} alt="" loading="lazy" />
      </div>
    )
  }

  if (variant === 'dashboard') {
    return (
      <div className="mock mock--dash">
        <Chrome label="nova.app / overview" />
        <div className="mock__screen">
          <aside className="mock-side">
            <span className="mock-side__logo">N</span>
            <span className="mock-side__item is-active">
              <i /> Overview
            </span>
            <span className="mock-side__item">
              <i /> Analytics
            </span>
            <span className="mock-side__item">
              <i /> Customers
            </span>
            <span className="mock-side__item">
              <i /> Reports
            </span>
            <span className="mock-side__user" />
          </aside>

          <div className="mock-main">
            <div className="mock-main__head">
              <div>
                <span className="mock-eyebrow">Dashboard</span>
                <h4>Revenue overview</h4>
              </div>
              <span className="mock-live">
                <i /> Live
              </span>
            </div>

            <div className="mock-stats">
              <div className="mock-stat">
                <span>MRR</span>
                <strong>$48.2k</strong>
                <em>+12.4%</em>
              </div>
              <div className="mock-stat">
                <span>Users</span>
                <strong>8,412</strong>
                <em>+4.1%</em>
              </div>
              <div className="mock-stat">
                <span>Churn</span>
                <strong>1.8%</strong>
                <em>−0.6%</em>
              </div>
            </div>

            <div className="mock-chart">
              <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="nova-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e10600" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#e10600" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 96C30 90 45 70 70 74S110 88 135 64 180 40 205 52s40 18 70-6 45-22 70-16 35-16 55-12v102H0Z"
                  fill="url(#nova-fill)"
                />
                <path
                  d="M0 96C30 90 45 70 70 74S110 88 135 64 180 40 205 52s40 18 70-6 45-22 70-16 35-16 55-12"
                  fill="none"
                  stroke="#e10600"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="345" cy="30" r="4" fill="#e10600" />
                <circle cx="345" cy="30" r="9" fill="none" stroke="#e10600" strokeOpacity=".25" />
              </svg>
              <div className="mock-chart__axis">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'store') {
    return (
      <div className="mock mock--store">
        <Chrome label="aurum.store / new-collection" />
        <div className="mock-store">
          <div className="mock-store__nav">
            <strong>AURUM</strong>
            <div className="mock-store__links">
              <span>Shop</span>
              <span>New</span>
              <span>Archive</span>
            </div>
            <span className="mock-store__bag">Bag (2)</span>
          </div>

          <div className="mock-store__hero">
            <div className="mock-store__copy">
              <span className="mock-eyebrow">New collection — 26</span>
              <h4>
                Quiet luxury,
                <br />
                every day.
              </h4>
              <span className="mock-store__btn">Shop now →</span>
            </div>
            <div className="mock-store__orb">
              <span />
            </div>
          </div>

          <div className="mock-store__grid">
            {['01', '02', '03'].map((item, index) => (
              <div className="mock-prod" key={item}>
                <div className={`mock-prod__img mock-prod__img--${index + 1}`} />
                <div className="mock-prod__row">
                  <span>Piece {item}</span>
                  <em>$120</em>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'orbit') {
    return (
      <div className="mock mock--orbit">
        <div className="mock-orbit__top">
          <span className="mock-orbit__brand">
            <i /> ORBIT / 3D
          </span>
          <span className="mock-orbit__step">STEP 02 — MATERIAL</span>
        </div>

        <div className="mock-orbit__stage">
          <span className="mock-orbit__ring mock-orbit__ring--1" />
          <span className="mock-orbit__ring mock-orbit__ring--2" />
          <span className="mock-orbit__ring mock-orbit__ring--3" />
          <span className="mock-orbit__core" />
          <span className="mock-orbit__glow" />
          <span className="mock-orbit__tag mock-orbit__tag--1">Drag to rotate</span>
          <span className="mock-orbit__tag mock-orbit__tag--2">360° view</span>
          <span className="mock-orbit__axis" />
        </div>

        <div className="mock-orbit__bottom">
          <div className="mock-orbit__meta">
            <span>Matte Crimson</span>
            <em>AA-01</em>
          </div>
          <div className="mock-orbit__swatches">
            <i className="is-active" />
            <i />
            <i />
          </div>
          <span className="mock-orbit__cta">Add to cart</span>
        </div>
      </div>
    )
  }

  return (
    <div className="mock mock--chat">
      <Chrome label="pulse.chat / design-team" />
      <div className="mock-chat">
        <aside className="mock-chat__side">
          <span className="mock-chat__brand">
            <i /> pulse
          </span>
          <span className="mock-chat__label">Channels</span>
          <span className="mock-chat__room is-active"># design-team</span>
          <span className="mock-chat__room"># product</span>
          <span className="mock-chat__room"># engineering</span>
          <span className="mock-chat__room"># random</span>
          <span className="mock-chat__label">Direct</span>
          <span className="mock-chat__person">
            <i /> Hamza
          </span>
          <span className="mock-chat__person">
            <i /> Ayesha
          </span>
        </aside>

        <div className="mock-chat__main">
          <div className="mock-chat__head">
            <span>
              # design-team
              <em>6 online</em>
            </span>
            <span className="mock-chat__avatars">
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="mock-chat__body">
            <div className="mock-bubble mock-bubble--in">
              <span className="mock-chat__name">Ayesha · 10:24</span>
              The new dashboard motion feels so smooth 🔥
            </div>
            <div className="mock-bubble mock-bubble--out">
              <span className="mock-chat__name">You · 10:25</span>
              Shipped the spring transitions this morning.
            </div>
            <div className="mock-bubble mock-bubble--in">
              <span className="mock-chat__name">Hamza · 10:26</span>
              Reviewing the mobile pass now 👀
            </div>
            <div className="mock-chat__typing">
              <i />
              <i />
              <i />
              Ayesha is typing
            </div>
          </div>

          <div className="mock-chat__input">
            Message #design-team
            <span>↑</span>
          </div>
        </div>
      </div>
    </div>
  )
}
