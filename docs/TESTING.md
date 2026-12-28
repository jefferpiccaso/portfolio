# Testing

Keep it proportionate. This is a small static site.

## Priorities
1. **Manual checks** on real devices
2. **Automated quality checks** (Lighthouse, accessibility, links)
3. **A few E2E/unit tests** for critical paths

## Tools
| Purpose | Tool |
|---|---|
| Lint / types | ESLint, `tsc --noEmit` |
| Unit / component | Vitest + React Testing Library |
| End-to-end | Playwright |
| Accessibility | axe (via Playwright or browser extension) |
| Performance / SEO | Lighthouse (Chrome DevTools / CI) |

## What To Test
- **Contact form:** validation errors show, success state shows, honeypot blocks bots
- **Theme toggle:** persists and respects system preference
- **Navigation:** anchor links scroll to the right sections; mobile menu opens/closes
- **Data:** every project has required fields (a simple unit test over `projects.ts`)

## Manual Checklist (before each release)
- [ ] Tested at 360px, 768px, 1024px, 1440px
- [ ] Tested on a real iPhone and/or Android phone
- [ ] Tested in Chrome, Safari, Firefox
- [ ] Keyboard-only navigation works; focus is always visible
- [ ] Images have alt text; no layout shift
- [ ] All links work (live demos, GitHub, resume)
- [ ] Open Graph preview looks right (check with a link-preview debugger)
- [ ] Reduced-motion setting disables animations

## Quality Gates
- Lighthouse 90+ on all four categories (mobile)
- Zero axe critical/serious violations
- `npm run lint`, `typecheck`, and `build` pass

## Scripts (target)
```
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```
