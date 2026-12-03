# Kareem Ullah — Developer Portfolio

A bold red, black and white developer portfolio built with **React + Vite**, **Three.js** and a small **Node.js/Express** API for the contact form. The design follows an editorial poster aesthetic: oversized typography, a duotone portrait cutout, dotted grids, diagonal stripes and a signature script accent.

![Stack](https://img.shields.io/badge/React-18-0b0b0b?style=flat-square&logo=react)
![Stack](https://img.shields.io/badge/Vite-6-0b0b0b?style=flat-square&logo=vite)
![Stack](https://img.shields.io/badge/Three.js-0.170-0b0b0b?style=flat-square&logo=three.js)
![Stack](https://img.shields.io/badge/Node.js-Express%204-0b0b0b?style=flat-square&logo=node.js)

## Features

- **Loading screen** with an animated progress counter and exit transition
- **Hero section** with a WebGL particle constellation, wireframe rings and mouse parallax (Three.js)
- **Custom cursor**, scroll progress bar and scroll-triggered reveal animations (IntersectionObserver + CSS)
- **Sticky navigation** with active-section tracking and a full-screen mobile menu
- **About** section with animated counters and a duotone portrait composition
- **Skills** cards with animated proficiency bars and a tech-chip toolbox
- **Filterable projects** grid with hand-built CSS/JSX UI previews (no stock screenshots)
- **Experience timeline** and education column
- **Dark contact section** with a working form backed by the Express API
- Fully responsive from 320 px up, with `prefers-reduced-motion` support
- Downloadable CV placeholder at `public/kareem-ullah-cv.pdf`

## Tech stack

| Layer      | Tools                                                        |
| ---------- | ------------------------------------------------------------ |
| Frontend   | React 18, Vite 6, vanilla CSS, Three.js                       |
| Backend    | Node.js, Express 4, CORS                                      |
| Fonts      | Archivo, Inter, Great Vibes (Google Fonts)                    |
| Animation  | CSS transitions/keyframes, IntersectionObserver, WebGL        |

## Getting started

```bash
npm install
```

Run the frontend only:

```bash
npm run dev
```

Run the frontend **and** the contact API together:

```bash
npm run dev:all
```

- App: http://localhost:5173
- API: http://localhost:5000

> `npm run dev` alone is enough to browse the site. The contact form needs the API, so use `npm run dev:all` when testing submissions. If the API is offline, the form shows a fallback message with the email address.

## Production build

```bash
npm run build
npm start
```

`npm start` boots Express, serves the contents of `dist/` and keeps the contact API live on the same origin. Set a custom port with `PORT=8080 npm start`.

## Contact API

| Method | Route          | Description                          |
| ------ | -------------- | ------------------------------------ |
| GET    | `/api/health`  | Health check                         |
| POST   | `/api/contact` | Validate, store and email a contact message |

Messages are appended to `server/data/messages.json`, which is git-ignored, and emailed to `CONTACT_EMAIL`. The endpoint validates name, email and message length, trims input and applies a small in-memory rate limit (6 requests per 10 minutes per IP).

For Gmail delivery, copy `.env.example` to `.env`, add a Gmail App Password to `GMAIL_APP_PASSWORD`, and restart the API. Create the app password in the Google Account security settings after enabling 2-Step Verification. Keep `.env` private; only `.env.example` belongs in source control. The visitor's email is set as `Reply-To`, so replies go directly back to them.

## Project structure

```text
.
├── public/
│   ├── images/              # served portrait and logo assets
│   ├── icons/
│   ├── models/
│   ├── favicon.svg
│   └── kareem-ullah-cv.pdf  # downloadable CV placeholder
├── server/
│   ├── index.js             # Express API + static hosting in production
│   └── data/                # messages.json (generated, git-ignored)
├── src/
│   ├── assets/               # source images, fonts and models
│   ├── components/
│   │   ├── Button/
│   │   ├── Footer/
│   │   ├── Header/
│   │   ├── Loader/
│   │   └── shared/           # reusable UI helpers and icons
│   ├── sections/             # About, Contact, Experience, Hero, Projects, Skills
│   ├── three/                # Three.js scene
│   ├── data/                 # profile, skills, projects and experience
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── styles/               # global base and responsive styles
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Customising

- **Profile and contact details** — edit `src/data/profile.js`.
- **Skills, projects, experience** — edit their respective files in `src/data/`.
- **Photos** — replace `public/images/hero-portrait.webp` (transparent-background cutout) and `public/images/about-portrait.jpg` (4:5 crop). The source portrait is in `src/assets/images/person-1.png`.
- **CV** — edit `src/cv/Resume.html` for the layout and contact details, export it as `public/kareem-ullah-cv.pdf`, then run `npm run build` to copy it into `dist/`.
- **Colors** — the palette lives in `:root` inside `src/styles/base.css` (`--red`, `--ink`, `--paper`).
- **Contact email** — update `profile.email` in `src/data/profile.js` and configure the API recipient in `.env`.

## Notes

The persona, copy, projects and CV in this repository are demo content based on the supplied design brief. Replace the portrait with your own photo if you deploy this as your personal site.
