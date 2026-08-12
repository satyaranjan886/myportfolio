# Security

> **Phase 22 implemented.** Baseline practices for a frontend portfolio with a contact API route.  
> **Phase 32:** Full pre-deploy audit recorded in `docs/FINAL_PRODUCTION_AUDIT.md`.

## Principles

1. **Secrets stay server-side** — never `NEXT_PUBLIC_*` for tokens, keys, or webhook URLs.
2. **Never commit** `.env`, `.env.local`, or credential files.
3. **Validate all input** on the server, even when the client validates too.
4. **Fail safely** — generic error messages to users; no stack traces in responses.
5. **HTTPS in production** for outbound webhook endpoints.

## Environment variables

| Variable | Public? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URL |
| `NEXT_PUBLIC_SITE_NAME` | Yes | Brand / site name |
| `NEXT_PUBLIC_AUTHOR_NAME` | Yes | Author display name |
| `CONTACT_FORM_ENDPOINT` | **No** | Server-only webhook URL |
| `CONTACT_FORM_ACCESS_KEY` | **No** | Optional bearer token for webhook |
| `GITHUB_TOKEN` | **No** | Future server-side GitHub API adapter |

Template: `.env.example` (committed). Local secrets: `.env.local` (gitignored).

`src/lib/env.ts` reads server vars and throws if secret keys are accidentally prefixed with `NEXT_PUBLIC_`.

## Git hygiene

`.gitignore` excludes:

- `.env`, `.env.*` (except `.env.example`)
- `*.pem`, `*.key`, `*.p12`
- `credentials.json`, `service-account*.json`, `secrets.json`

## Contact API (`POST /api/contact`)

| Control | Implementation |
| --- | --- |
| Method allowlist | `POST` only; others return `405` |
| Rate limit | 5 requests / minute / IP (in-memory, best-effort) |
| Body size cap | 16 KB (`Content-Length` check) |
| Validation | Length limits + allowed enum values for selects |
| Provider secrets | `getContactFormProvider()` reads env server-side only |
| HTTPS webhook | Required in production for `CONTACT_FORM_ENDPOINT` |
| Error responses | Generic copy; no internal details leaked |

Without `CONTACT_FORM_ENDPOINT`, submissions log via the console provider (dev-friendly, no email).

## HTTP security headers

Set globally in `next.config.ts`:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## Client / content rules

- No API keys in React components or client bundles
- External links use `rel="noopener noreferrer"` where appropriate
- Open-source GitHub adapter stub is server-only (`GITHUB_TOKEN` never exposed)

## Deployment checklist

- [x] `.env.example` committed; `.env` / `.env.local` gitignored (Phase 32 audit)
- [x] No secrets, keys, or credentials in tracked files (Phase 32 audit)
- [x] `npm audit` — 0 moderate+ vulnerabilities (Phase 32 audit)
- [ ] Set production env vars in Vercel (not in git) — **owner at deploy**
- [ ] Confirm `CONTACT_FORM_ENDPOINT` uses `https://` — **owner at deploy**
- [ ] Verify `.env.local` is not tracked — **owner after local dev**
- [ ] Rotate keys if ever committed accidentally

## Out of scope (v1)

- WAF / DDoS protection (use Vercel/platform features if needed)
- CAPTCHA / honeypot (can add later if spam becomes an issue)
- CSP nonce strategy (add when third-party scripts are introduced)
