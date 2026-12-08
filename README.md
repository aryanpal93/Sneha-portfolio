# Sneha Singh — Portfolio

A modern, multi-page personal portfolio built with **Next.js (React)** and a **Node.js** backend (Next.js API routes).

## Pages (7)

1. **Home** `/` — hero, animated role, stats, highlights, featured projects, CTA
2. **About** `/about` — bio, quick facts, strengths, expertise cloud
3. **Skills** `/skills` — grouped skill set + specialisation keywords
4. **Experience** `/experience` — career timeline (Mercor, AfterQuery, Careerfixx, Incomeshala)
5. **Projects** `/projects` — AI annotation & LLM evaluation projects
6. **Education** `/education` — degrees + relevant coursework
7. **Contact** `/contact` — working contact form posting to a Node.js API route

Plus a custom **404** page.

## Features

- Fully responsive (desktop → mobile) with a collapsible nav
- Dark theme, gradient accents, scroll-reveal animations, typing hero
- **Resume download** link in the navbar, hero, about, contact and footer
- Node.js API route (`/api/contact`) that validates and stores messages in `data/messages.log`

## Run locally

```powershell
npm install
npm run dev
```

Then open **http://localhost:3000**.

## Production build

```powershell
npm run build
npm run start
```

## Update your content

All text lives in [`lib/data.js`](lib/data.js) — edit it in one place and every page updates.
Replace `public/sneha.jpg` (photo) and `public/Sneha_Singh_Resume.pdf` (resume) to swap assets.

## Tech

- Next.js 14 (App Router) · React 18 · Node.js runtime
- Plain CSS design system (no CSS framework) in `app/globals.css`
