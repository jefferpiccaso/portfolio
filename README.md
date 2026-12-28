# Jeffer Piccaso: Portfolio

A quiet, light, premium portfolio. White / black / gray only, one continuous scroll.
All content comes from `Jeffer_Piccaso_Resume.pdf` and lives in **`src/lib/data.ts`**.

**Stack:** Next.js 15 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Zod · Web3Forms (optional) · ESLint + Prettier.

## Run it locally

```bash
npm install
npm run logos      # optional: downloads official brand logos into public/logos
npm run dev        # http://localhost:3000
```

Other commands: `npm run lint` · `npm run typecheck` · `npm run build` (static site in `/out`) · `npm run format`.

To preview the production build: `npx serve out`.

## Sections

| # | Section | Component | Idea |
|---|---------|-----------|------|
| – | Hero | `hero/Hero.tsx` | Portrait, outlined ghost first name, role heading, CTAs |
| 01 | About | `sections/About.tsx`, `IdCard.tsx` | Hanging lanyard ID card (pendulum physics, flips on hover/tap/Enter) |
| 02 | Skills | `sections/Skills.tsx` | Periodic table of the stack, family filters, inspector panel |
| 03 | Work | `sections/Work.tsx` | Expanding accordion gallery (vertical accordion on small screens) |
| 04 | Certifications | `sections/Certifications.tsx` | Ink-flood index list |
| 05 | Experience | `sections/Experience.tsx` | Education + experience on one scroll-drawn path |
| 06 | Contact | `sections/Contact.tsx` | Hopping headline, copy-email chip, optional form |

**Left out on purpose:** *Achievements*. The résumé has no ranks, platform stats or honours, so the section and its nav link were removed instead of inventing content. The hero video was also skipped; a placeholder portrait is used.

## Things to replace / configure

1. **Portrait:** `public/portrait-placeholder.svg` is a generated placeholder. Add your photo as e.g. `public/portrait.webp` (4:5, about 480×600, plain light background) and change `PROFILE.portrait` in `src/lib/data.ts`.
2. **Contact form (optional):** copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` (free key at web3forms.com). Without it, only the email/phone/social links are shown.
3. **Live URL (later):** set `NEXT_PUBLIC_SITE_URL` once you have a domain; it feeds social-preview metadata, `sitemap.xml` and `robots.txt`.
4. **Project links:** add `github?: string` to a project in `data.ts` when you have repo URLs. Nothing is shown until a real link exists.
5. **Résumé:** replace `public/Jeffer_Piccaso_Resume.pdf` with a newer PDF of the same name.

## Deliberate deviations from the original master prompt

- No hero video pipeline (skipped by request). No Lenis; native smooth scroll is used (disabled for `prefers-reduced-motion`).
- Animation is CSS + IntersectionObserver + small `requestAnimationFrame` loops, plus **Motion** only in the navigation (active-pill indicator, mobile menu).
- Icons are **Lucide** (thin line icons) for concepts and as the fallback when a brand logo is missing.
- Fonts use `next/font/google`: Next downloads them at build time and serves them from your own domain (no runtime Google requests).
- Skills tiles use official **devicon** logos where they exist; brands without a devicon (SQL, OpenCart, Orange, concepts) use line icons.
- Every project panel carries an "Illustrative UI" label: they are sketches, not screenshots.

## Credits & licences

- Brand logos (downloaded by `npm run logos`): [devicon](https://github.com/devicons/devicon), MIT licence. Logos remain trademarks of their owners.
- Fonts: Inter Tight, Instrument Serif, JetBrains Mono, all under the SIL Open Font License.

## Docs

Project docs live in `/docs` (PRD, design system, architecture, security, code style, testing). `AGENTS.md` is for AI coding tools.
