# Design System

> Fill in the values marked TODO after choosing a direction. Keep it minimal.

## Principles
- Clean, content-first, fast
- High contrast and readable on small screens
- Motion supports content, never distracts

## Color Tokens (define as CSS variables / Tailwind theme)
| Token | Light | Dark |
|---|---|---|
| `--bg` | TODO | TODO |
| `--surface` | TODO | TODO |
| `--text` | TODO | TODO |
| `--muted` | TODO | TODO |
| `--accent` | TODO | TODO |
| `--border` | TODO | TODO |

Rules: text/background contrast must meet WCAG AA (4.5:1). Never rely on color alone to convey meaning.

## Typography
- Headings: TODO (e.g. Inter, Geist, or Space Grotesk)
- Body: TODO
- Mono (code): TODO (e.g. JetBrains Mono)
- Use `next/font` to self-host; no layout shift
- Scale: `text-sm` / `base` / `lg` / `xl` / `2xl` / `4xl` / `6xl` (use `clamp()` for hero)

## Spacing and Layout
- Spacing follows Tailwind's 4px scale
- Max content width: `max-w-6xl`, centered, with `px-4 sm:px-6 lg:px-8`
- Section vertical padding: `py-16 md:py-24`

## Breakpoints (Tailwind defaults, mobile-first)
| Name | Min width | Typical use |
|---|---|---|
| base | 0 | phones |
| `sm` | 640px | large phones |
| `md` | 768px | tablets |
| `lg` | 1024px | laptops |
| `xl` | 1280px | desktops |
| `2xl` | 1536px | large screens |

Write base styles for mobile first, then add `md:` / `lg:` overrides.

## Components
- **Button:** primary (filled accent), secondary (outline), ghost. Min tap target 44x44px
- **Card:** surface background, 1px border, `rounded-2xl`, subtle hover lift
- **Tag/Badge:** small rounded pill for tech stack
- **Link:** visible underline or color change on hover and focus
- **Focus state:** always visible (`focus-visible:ring-2`)

## Icons
- Lucide only, 20-24px, `strokeWidth` 1.5-2, decorative icons get `aria-hidden`

## Motion (Motion library)
- Durations 150-400ms, ease-out
- Use for: section fade-in on scroll, hover/press feedback, page transitions
- Animate `opacity` and `transform` only (cheap on phones)
- Wrap in a check for `prefers-reduced-motion` and disable if set

## Images
- Use `next/image`, WebP/AVIF, explicit width/height, descriptive `alt` text
