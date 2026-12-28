# Code Style

## TypeScript
- `strict: true`; no `any` (use `unknown` and narrow)
- Prefer `type` for props and data shapes
- Explicit return types on exported functions
- Use `const` by default

## React
- Function components only
- One component per file; file name matches component (`ProjectCard.tsx`)
- Props typed in the same file; destructure in the signature
- Keep components small (under ~150 lines); extract when they grow
- Server components by default; `"use client"` only when needed
- Avoid prop drilling beyond 2 levels, use composition or context

## Naming
| Thing | Convention | Example |
|---|---|---|
| Components | PascalCase | `HeroSection` |
| Files (components) | PascalCase | `HeroSection.tsx` |
| Files (utilities/data) | camelCase or kebab-case | `projects.ts` |
| Variables/functions | camelCase | `getFeaturedProjects` |
| Constants | UPPER_SNAKE_CASE | `SITE_URL` |
| Booleans | `is/has/should` prefix | `isOpen` |

## Styling
- Tailwind utility classes; extract to a component (not `@apply`) when repeated
- Use design tokens from `DESIGN_SYSTEM.md`; no hard-coded hex colors in components
- Mobile-first: base styles first, then `md:` / `lg:`
- Merge conditional classes with a `cn()` helper (`clsx` + `tailwind-merge`)

## Imports
Order: React/Next, third-party, internal (`@/`), relative, styles. Use the `@/` alias.

## Tooling
- ESLint (Next.js config) + Prettier (with Tailwind plugin)
- Run `npm run lint` and `npm run typecheck` before committing
- Optional: Husky + lint-staged for pre-commit checks

## Git
- Branches: `feat/hero-section`, `fix/navbar-overflow`
- Commits follow Conventional Commits: `feat: add projects section`, `fix: correct mobile padding`, `docs: update PRD`
- Small, focused commits; `main` always deployable

## Comments
Explain *why*, not *what*. No commented-out code.
