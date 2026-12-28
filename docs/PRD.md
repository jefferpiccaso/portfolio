# PRD: Jeffer Piccaso Portfolio

## 1. Goal
A fast, polished personal website that helps me get hired as a developer. Visitors should understand who I am, see my best work, and contact me in under 60 seconds.

## 2. Audience
- **Primary:** recruiters and hiring managers (skim quickly, often on mobile)
- **Secondary:** engineers reviewing my code, freelance clients

## 3. Success Criteria
- Lighthouse score 90+ in Performance, Accessibility, Best Practices, SEO
- Loads in under 2s on a mid-range phone over 4G
- Works cleanly from 360px to 1536px+ wide
- Link previews (LinkedIn, Slack, WhatsApp) show a proper title, description, and image
- Contact form delivers messages to my inbox

## 4. Scope (v1)
| Section | Content |
|---|---|
| Hero | Name, role, one-line pitch, CTA buttons (View Projects, Contact) |
| About | Short bio, photo, key skills |
| Projects | 3-4 featured projects: screenshot/demo, tech used, problem solved, live + GitHub links |
| Experience | Roles, internships, education (brief) |
| Contact | Form, email, GitHub, LinkedIn |
| Footer | Social links, resume download |

## 5. Out of Scope (v1)
- Blog / CMS
- User accounts or any database
- Backend or custom API
- Multi-language support

## 6. Features
- Responsive layout, mobile-first
- Light/dark mode (respects system preference)
- Subtle scroll and hover animations (respect `prefers-reduced-motion`)
- Downloadable resume (PDF)
- SEO: meta tags, Open Graph image, sitemap, robots.txt

## 7. Content To Prepare (before building)
- [ ] Short bio (3-4 sentences)
- [ ] Professional photo
- [ ] 3-4 projects with screenshots, descriptions, links
- [ ] Resume PDF
- [ ] Skills list
- [ ] Social links

## 8. Constraints
- Free hosting (Vercel), only cost is the domain (`jefferpiccaso.dev`)
- No backend at launch
- Solo build

## 9. Milestones
1. Content and wireframes
2. Project setup, design tokens, layout shell
3. Build sections
4. Responsive, accessibility, performance pass
5. SEO, analytics, domain, deploy
6. Share on LinkedIn/GitHub/resume

## 10. Future Ideas
Blog (MDX), case-study pages, project filters, testimonials.

---

## Build notes (v1 as built)

- Sections: Hero, About (ID card), Skills (periodic table), Work (accordion), Certifications, Experience (timeline), Contact. **Achievements removed**: the résumé contains no ranks or platform stats.
- Light theme only (white / black / gray). No dark mode in v1.
- No hero video; placeholder portrait until a real photo is added.
- Hosting and domain are deferred; develop and test locally first.
