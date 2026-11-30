# Henrique Freitas — Portfolio

Personal portfolio presenting my backend-focused software engineering background, real projects, core stack, and contact channels. Live at [henriquefreitas.tech](https://henriquefreitas.tech).

## Stack & Architecture

- **Framework:** Astro 7 (static output)
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 + self-hosted fonts (`@fontsource/space-grotesk`, `@fontsource/jetbrains-mono`)
- **Theme:** 100% Dark Mode (`#07080a` + `#e8b04b`)
- **Internationalization:** Static routes `/` (PT-BR default) and `/en/` (English) with `canonical` and `hreflang` metadata
- **Security:** Strict Content Security Policy (`script-src 'self'`, `style-src 'self'`, zero inline scripts/styles, zero `data:` URIs) and security headers configured in `vercel.json`
- **Hosting:** Vercel

## Commands

```bash
npm run dev      # Start local dev server
npm run check    # Run Astro & TypeScript checks
npm run build    # Build production static output to dist/
npm run preview  # Preview the production build locally
```

## Projects

### BunkerCode (Featured — In Development)

Self-authored programming learning platform featuring courses, Markdown lessons, and hands-on code practice initially focused on backend development.

- **Stack:** PNPM Monorepo, TypeScript, React, Node.js, NestJS
- **GitHub:** https://github.com/hfreitasdev/BunkerCode

### Cadisk (Client Project — Freelance)

Operational workflow management system built for a dental prosthesis laboratory to centralize cases, clients, deadlines, deliveries, financial tracking, and visual tooth selection via an interactive odontogram.

- **Stack:** Full Stack, React, Node.js, PostgreSQL, PWA
- **Live Demo:** https://cadisk.vercel.app/
- **GitHub:** https://github.com/hfreitasdev/Dental-lab

### BunkerMode (Personal Project — Completed Version)

Personal organization application bringing together planning, goals, tasks, and activity tracking in an integrated experience.

- **Stack:** Full Stack, TypeScript, React, NestJS, PostgreSQL, PWA
- **Live Demo:** https://bunkermode.henriquefreitas.tech/
- **GitHub:** https://github.com/hfreitasdev/TaskSystem-BunkerMode

## Visual Identity & Assets

- `public/assets/img/favicon.svg` & `public/assets/img/favicon.png`: Mountain + bunker emblem shared across portfolio projects.
- `public/assets/pdf/HenriqueFreitasCV.pdf`: Downloadable CV.
- `src/assets/images/`: Source artwork (`abyss.png`, `ghost.png`, `myself.png`, `myself-cutout.png`) and active project covers (`bunkercode-promotional-cover.webp`, `cadisk-cover.png`, `bunkermode-cover.png`), optimized at build time via `astro:assets`.

## Contact

- **Email:** [henriquefreitasdev@gmail.com](mailto:henriquefreitasdev@gmail.com)
- **LinkedIn:** https://www.linkedin.com/in/hfreitasdev/
- **GitHub:** https://github.com/hfreitasdev
