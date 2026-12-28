# AGENTS.md

Instructions for AI coding agents working in this repo.

## Project
Personal developer portfolio for Jeffer Piccaso (jefferpiccaso.dev). Static Next.js site, TypeScript, Tailwind, deployed on Vercel. No backend or database.

## Read First
1. `docs/PRD.md`: what we're building and what's out of scope
2. `docs/ARCHITECTURE.md`: stack, folders, key decisions
3. `docs/DESIGN_SYSTEM.md`: tokens, spacing, components, motion
4. `docs/CODE_STYLE.md`: conventions
5. `docs/SECURITY.md` and `docs/TESTING.md` as relevant

## Commands
```
npm install
npm run dev          # local dev server
npm run lint
npm run typecheck
npm run test
npm run build        # must pass before finishing a task
```

## Rules
- Follow the design tokens; never hard-code colors or arbitrary spacing
- Mobile-first; verify layouts at 360px, 768px, 1024px
- TypeScript strict; no `any`
- Server components by default; add `"use client"` only when needed
- Portfolio content lives in `/data`, not inline in components
- Use `next/image` for images and give every image meaningful `alt` text
- Animate only `opacity`/`transform`; respect `prefers-reduced-motion`
- Keep accessibility intact: semantic HTML, labels, visible focus, keyboard support

## Never
- Commit secrets or `.env*` files
- Add a backend, database, or CMS without being asked
- Add heavy dependencies without justification (check bundle size)
- Add features outside the PRD scope
- Delete or rewrite files unrelated to the task

## Workflow
1. Restate the task and list the files you'll touch
2. Make small, focused changes
3. Run lint, typecheck, and build
4. Summarize what changed and anything left to do

## Definition of Done
- Works at all breakpoints
- Lint, typecheck, and build pass
- No console errors or accessibility regressions
- Docs updated if a decision changed
