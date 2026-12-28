# Security

A static portfolio has a small attack surface. Keep it that way.

## Rules
- Never commit secrets. `.env*` files are in `.gitignore`; commit only `.env.example`
- Treat anything prefixed `NEXT_PUBLIC_` as public
- No `dangerouslySetInnerHTML` unless content is trusted and sanitized
- External links to other sites use `rel="noopener noreferrer"`
- Add no third-party scripts without a clear reason

## Contact Form
- Use Web3Forms/Formspree (no custom backend)
- Add a honeypot field and enable the provider's spam protection (or hCaptcha/Turnstile)
- Validate on the client (e.g. Zod) for UX; the provider handles the rest
- Don't display raw error details to users

## Headers (set in `vercel.json` or `next.config`)
- `Content-Security-Policy` (start strict, allow only needed hosts)
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (disable camera, mic, geolocation)

## Dependencies
- Enable GitHub Dependabot and security alerts
- Run `npm audit` before releases
- Commit the lockfile; pin major versions

## Accounts
- 2FA on GitHub, Vercel, domain registrar, and email
- Registrar lock and WHOIS privacy on
- Auto-renew on for the domain

## Privacy
- Don't publish a home address or personal phone number; use a contact form or a dedicated email
- If analytics are cookie-free (Vercel/Plausible), no cookie banner is needed
