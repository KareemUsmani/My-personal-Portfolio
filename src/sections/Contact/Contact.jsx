import { useState } from 'react'
import { profile, socials } from '../../data/profile'
import Button from '../../components/Button/Button'
import { ArrowRight, Mail, MapPin, Phone, Send, socialIcons } from '../../components/shared/Icons'
import ParticleBackdrop from '../../components/shared/ParticleBackdrop'
import Reveal from '../../components/shared/Reveal'
import SectionHeader from '../../components/shared/SectionHeader'

const emptyForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (status !== 'idle') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(payload.message || 'Something went wrong.')
      }

      setStatus('success')
      setFeedback("Thanks! Your message is in my inbox — I'll reply within 24 hours.")
      setForm(emptyForm)
    } catch (error) {
      setStatus('error')
      setFeedback(
        error.message === 'Failed to fetch'
          ? `The API server is offline. Run "npm run dev:all" or email me at ${profile.email}.`
          : error.message,
      )
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact__grid-bg" aria-hidden="true" />
      <ParticleBackdrop variant="dark" density={0.9} />

      <div className="container">
        <div className="contact__head">
          <SectionHeader
            light
            eyebrow="Contact"
            dot={false}
            title={
              <>
                Have a project in mind?
                <br />
                Let&apos;s <span className="text-red">build it.</span>
              </>
            }
            description="Tell me a little about what you're working on. Whether it's a new product, a redesign or a tricky feature — I'd love to hear it."
          />
          <Reveal variant="up" delay={180} className="contact__availability">
            {profile.availability}
          </Reveal>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <Reveal variant="left" className="contact__card">
              <a href={`mailto:${profile.email}`} className="contact__card-row">
                <span className="contact__icon">
                  <Mail size={20} />
                </span>
                <span>
                  <em>Email</em>
                  <strong>{profile.email}</strong>
                </span>
                <ArrowRight size={18} className="contact__card-arrow" />
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact__card-row">
                <span className="contact__icon">
                  <Phone size={20} />
                </span>
                <span>
                  <em>Phone</em>
                  <strong>{profile.phone}</strong>
                </span>
                <ArrowRight size={18} className="contact__card-arrow" />
              </a>
              <div className="contact__card-row contact__card-row--static">
                <span className="contact__icon">
                  <MapPin size={20} />
                </span>
                <span>
                  <em>Location</em>
                  <strong>{profile.location}</strong>
                </span>
              </div>
            </Reveal>

            <Reveal variant="left" delay={140} className="contact__socials">
              <span>Follow along</span>
              <div>
                {socials.map((social) => {
                  const Icon = socialIcons[social.icon]
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="contact__social"
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <Reveal variant="right" delay={120}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-top">
                <h3>Send a message</h3>
                <span>Usually replies in 24h</span>
              </div>

              <div className="contact__fields">
                <label className="field">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    maxLength={80}
                  />
                </label>
                <label className="field">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    required
                    maxLength={120}
                  />
                </label>
              </div>

              <label className="field">
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="A new product idea"
                  maxLength={140}
                />
              </label>

              <label className="field">
                <span>Your message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about the project, timeline and budget..."
                  required
                  maxLength={2000}
                />
              </label>

              <Button type="submit" className="contact__submit" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <>
                    <span className="spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <Send size={18} />
                  </>
                )}
              </Button>

              {feedback && (
                <p className={`contact__feedback contact__feedback--${status}`} role="status">
                  {feedback}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
