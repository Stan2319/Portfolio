# Austin Lapina Portfolio

## What This Is
A simple Next.js portfolio site for Austin Lapina.

## Stack
- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Vercel (deployment)

## Key Rules
- TypeScript strict mode always
- All API keys and secrets in environment variables, never hardcoded
- All external links must have rel="noopener noreferrer"
- No inline scripts

## Structure
- `app/` — Next.js App Router pages and layouts
- `app/page.tsx` — main portfolio page (hero, projects, skills)
- `app/globals.css` — global styles (Tailwind import)
- `public/` — static assets

## Code Style
- Small single-responsibility components
- Descriptive variable names
- ESLint + Prettier enforced
