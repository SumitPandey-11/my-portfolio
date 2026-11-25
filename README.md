# Sumit Pandey — Portfolio

Personal portfolio built with React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion.

## Stack

- Vite 8 — dev server & bundler
- React 19 + TypeScript
- Tailwind CSS v4 (via @tailwindcss/vite)
- Framer Motion — animations
- react-icons — icon set

## Structure

src/
  components/      UI components (Hero, About, Projects, Skills, Experience, Contact, ...)
  data/            Content (hero, about, projects, skills, experience)
  App.tsx          Composition root
  index.css        Tailwind entry + theme tokens
  main.tsx         React entry
  site.ts          Global site config (name, email, socials, nav)
  types.ts         Shared TypeScript interfaces

## Customize

Edit src/site.ts and the files in src/data/ to swap in your own info, projects, skills, and experience. Colors live as CSS variables in src/index.css (@theme block).

## Scripts

- npm run dev      Start local dev server
- npm run build    Type-check + build
- npm run preview  Preview production build
- npm run lint     Lint with Oxlint

## Deploy

Zero-config on Vercel or Netlify — build command: npm run build, output dir: dist.

Built with care.
