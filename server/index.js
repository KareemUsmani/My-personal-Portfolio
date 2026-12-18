import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import { buildContactEmailHtml } from './emailTemplate.js'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 5000
const MESSAGES_FILE = path.join(__dirname, 'data', 'messages.json')
const DIST_DIR = path.join(__dirname, '..', 'dist')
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

const app = express()

app.use(cors())
app.use(express.json({ limit: '64kb' }))

/* --------------------------------------------------------------------------
   Tiny in-memory rate limiter: 6 requests / 10 minutes per IP
   -------------------------------------------------------------------------- */
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 6
const hits = new Map()

function rateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown'
  const now = Date.now()
  const entry = hits.get(ip)

  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { start: now, count: 1 })
    return next()
  }

  entry.count += 1
  if (entry.count > MAX_REQUESTS) {
    return res.status(429).json({ ok: false, message: 'Too many messages. Please try again later.' })
  }

  return next()
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'kareem-portfolio-api', uptime: process.uptime() })
})

app.post('/api/contact', rateLimit, async (req, res) => {
  try {
    if (!mailTransport) {
      return res.status(503).json({
        ok: false,
        message: 'Email delivery is not configured. Add Gmail credentials to the server environment.',
      })
    }

    const { name = '', email = '', subject = '', message = '' } = req.body ?? {}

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

    let messages = []
    try {
      const raw = await fs.readFile(MESSAGES_FILE, 'utf8')
      messages = JSON.parse(raw)
      if (!Array.isArray(messages)) messages = []
    } catch {
      messages = []
    }

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject || 'Portfolio enquiry',
      message: cleanMessage,
      ip: req.ip,
      createdAt: new Date().toISOString(),
    }

    messages.push(entry)
    await fs.mkdir(path.dirname(MESSAGES_FILE), { recursive: true })
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8')

    try {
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
    } catch (error) {
      console.error('[contact] email delivery failed', error)
      return res.status(502).json({
        ok: false,
        message: `Message saved, but email delivery failed. Please try again or email ${CONTACT_EMAIL} directly.`,
      })
    }

    console.log(`[contact] ${entry.name} <${entry.email}> — ${entry.subject}`)

    return res.status(201).json({
      ok: true,
      message: 'Message received.',
      id: entry.id,
    })
  } catch (error) {
    console.error('[contact] error', error)
    return res.status(500).json({ ok: false, message: 'Server error. Please try again.' })
  }
})

/* Serve the production build when it exists (npm run build && npm start) */
try {
  await fs.access(DIST_DIR)
  app.use(express.static(DIST_DIR))
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'))
  })
} catch {
  app.get('/', (req, res) => {
    res.type('html').send(`
      <body style="font-family:system-ui;padding:40px;background:#0b0b0b;color:#fff">
        <h1 style="color:#e10600">Portfolio API is running</h1>
        <p>Start the Vite app with <code>npm run dev</code> and open <code>http://localhost:5173</code>.</p>
        <p>Or build the site first, then restart this server.</p>
      </body>
    `)
  })
}

app.listen(PORT, () => {
  console.log(`\n  Portfolio API ready on http://localhost:${PORT}`)
  console.log(`  POST /api/contact  ·  GET /api/health\n`)
})
