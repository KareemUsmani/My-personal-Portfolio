import nodemailer from 'nodemailer'
import { buildContactEmailHtml } from '../server/emailTemplate.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 6
const hits = new Map()

const GMAIL_USER = process.env.GMAIL_USER
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'kareemusmani80@gmail.com'
const mailTransport =
  GMAIL_USER && GMAIL_APP_PASSWORD
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
      })
    : null

function rateLimited(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])?.trim()
  const key = ip || req.socket?.remoteAddress || 'unknown'
  const now = Date.now()
  const entry = hits.get(key)

  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(key, { start: now, count: 1 })
    return false
  }

  entry.count += 1
  return entry.count > MAX_REQUESTS
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, message: 'Method not allowed.' })
  }

  if (rateLimited(req)) {
    return res.status(429).json({ ok: false, message: 'Too many messages. Please try again later.' })
  }

  if (!mailTransport) {
    return res.status(503).json({
      ok: false,
      message: 'Email delivery is not configured. Add Gmail credentials to the server environment.',
    })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body ?? {}
    const { name = '', email = '', subject = '', message = '' } = body ?? {}

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof subject !== 'string' ||
      typeof message !== 'string'
    ) {
      return res.status(400).json({ ok: false, message: 'Invalid form data.' })
    }

    const cleanName = name.trim().replace(/\s+/g, ' ').slice(0, 80)
    const cleanEmail = email.trim().slice(0, 120)
    const cleanSubject = subject.trim().replace(/\s+/g, ' ').slice(0, 140)
    const cleanMessage = message.trim().slice(0, 2000)

    if (cleanName.length < 2) {
      return res.status(400).json({ ok: false, message: 'Please enter your name.' })
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      return res.status(400).json({ ok: false, message: 'Please enter a valid email address.' })
    }

    if (cleanMessage.length < 10) {
      return res.status(400).json({ ok: false, message: 'Your message is a little too short.' })
    }

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject || 'Portfolio enquiry',
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    }

    await mailTransport.sendMail({
      from: `Portfolio contact form <${GMAIL_USER}>`,
      to: CONTACT_EMAIL,
      replyTo: entry.email,
      subject: `Portfolio enquiry: ${entry.subject}`,
      text: [
        'A new message was submitted through your portfolio contact form.',
        '',
        `Name: ${entry.name}`,
        `Email: ${entry.email}`,
        `Subject: ${entry.subject}`,
        '',
        'Message:',
        entry.message,
      ].join('\n'),
      html: buildContactEmailHtml(entry),
    })

    return res.status(201).json({
      ok: true,
      message: 'Message received.',
      id: entry.id,
    })
  } catch (error) {
    console.error('[contact] error', error)
    return res.status(502).json({
      ok: false,
      message: `Message could not be sent right now. Please try again or email ${CONTACT_EMAIL} directly.`,
    })
  }
}
