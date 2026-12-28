# Architecture

## Stack
| Layer | Choice |
|---|---|
| Language | TypeScript (strict) |
| Framework | Next.js (App Router, static export) |
| UI | React |
| Styling | Tailwind CSS |
| Animation | Motion (`motion/react`) |
| Icons | Lucide (`lucide-react`) |
| Forms | Web3Forms (or Formspree), no backend |
| Hosting | Vercel |
| Analytics | Vercel Analytics (or Plausible) |
| Domain | jefferpiccaso.dev |
| VCS | Git + GitHub |

> Prefer Vite? Swap Next.js for Vite + React Router and add pre-rendering for SEO. Everything else stays the same.

## Folder Structure
```
/
├── app/
│   ├── layout.tsx          # root layout, fonts, metadata
│   ├── page.tsx            # home page (composes sections)
│   ├── sitemap.ts
│   ├── robots.ts
│   └── globals.css         # Tailwind + design tokens
├── components/
│   ├── sections/           # Hero, About, Projects, Experience, Contact
│   ├── ui/                 # Button, Card, Badge, Container
│   └── layout/             # Navbar, Footer, ThemeToggle
├── data/
│   ├── projects.ts         # typed project list
│   ├── experience.ts
│   └── site.ts             # name, links, SEO defaults
├── lib/                    # helpers (cn, constants)
├── public/                 # images, resume.pdf, favicon, og-image
├── docs/                   # these .md files
└── AGENTS.md
```

## Key Decisions
- **Static export** (`output: 'export'` in `next.config`): fast, free hosting, no server to maintain
- **Content as typed data** in `/data`, not a database or CMS. Adding a project = adding one object
- **Server components by default**; add `"use client"` only for interactive pieces (theme toggle, animations, form)
- **Single page + anchor links** for v1; add routes (`/projects/[slug]`) later if case studies are added
- **No global state library.** React state and context are enough

## Data Shape (example)
```ts
export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
};
```

## Deployment
1. Push to GitHub (`main`)
2. Vercel project connected to the repo, auto-deploys on push, preview URLs on PRs
3. Domain added in Vercel settings, DNS records set at registrar
4. Redirect `www` to apex (or vice versa), HTTPS is automatic

## Environment Variables
- `NEXT_PUBLIC_WEB3FORMS_KEY` (public access key, safe to expose by design)
- Keep `.env.local` out of Git; commit `.env.example`

---

## As built

- Source of truth for content: `src/lib/data.ts`.
- Smooth scroll is native CSS (no Lenis). Motion is used only in `Navigation.tsx`.
- Brand logos are fetched locally with `npm run logos` into `public/logos`.
- Fonts via `next/font/google` (self-hosted at build time).
