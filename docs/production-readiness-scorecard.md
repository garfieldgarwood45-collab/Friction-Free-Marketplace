# Production readiness scorecard

**Assessment date:** 2026-12-01
**Overall score:** 85/100
**Decision:** Conditional — implementation is at release-candidate stage; production launch evidence is not recorded here.

## Where we are in the process

**Current stage: pre-launch setup and verification.** The application and release workflows are implemented, and the latest repository commits are from 2026-11-27. The launch and handover guides describe the remaining work: configure/transfer owner-controlled provider accounts, apply and verify the current Supabase migrations, deploy the `main` branch to Railway, then collect hosted CI, production health, transaction, and installed-PWA evidence.

This checkout does not include proof that those external steps have happened. The latest GitHub Actions run is failed; a passing run is not attached to the release evidence template. Current production health, a completed real buyer/seller transaction, and iOS/Android installed-PWA runs are **unverified**, not confirmed failures. The 85/100 score therefore remains a repository-readiness score, not a statement that the live service is ready to accept users or payments.

**Hosted CI review (2026-12-01):** the latest observed GitHub Actions run for `main`, commit `2ca7618`, is failed ([run #85](https://github.com/garfieldgarwood45-collab/Friction-Free-Marketplace/actions/runs/46047463117)). The run history confirms the failure, but job logs were not available for diagnosis in this review. No CI points are awarded until the failure is diagnosed and a complete run passes.

**Admin Google sign-in audit (2026-12-01):** `/admin` correctly redirects to `/login?next=/admin`, and the production page displays “Continue with Google.” The app sends `https://www.frictionfree.co/auth/callback?next=%2Fadmin` as its OAuth `redirectTo`. A later return appeared at `http://localhost:3000/` instead, consistent with Supabase falling back to a local Site URL because the production callback URL is not allowed or the production Site URL is still local. Set the Supabase Site URL to `https://www.frictionfree.co` and allow `https://www.frictionfree.co/auth/callback` plus `https://www.frictionfree.co/**`; Supabase documents that OAuth `redirectTo` must be on the allowed list and that Site URL is the default destination. The project also returned `400 validation_failed: Unsupported provider: provider is not enabled` during an earlier attempt, so verify Google is enabled with the owner's Client ID and secret. The code in this checkout checks Auth's public provider settings before redirecting and, once deployed, will show a readable error when Google is disabled or provider settings cannot be verified. The admin login view states that an active admin role is required; 6 focused protected-route browser tests passed after rerunning one initial first-compilation timeout. The first Google sign-in provisions a regular member account, so initial owner admin access also requires the documented one-time [first-admin bootstrap](../scripts/prod/bootstrap-first-admin.sql). Callback and dashboard access remain unverified until production redirects correctly and owner sign-in succeeds.

**Email delivery audit (2026-12-01):** contact mail and marketplace notification mail now share the same checked Resend API sender. Provider errors are retained as queued notifications or shown truthfully on the contact form; support messages set Reply-To to the submitting user's email. Production validation/readiness now require `RESEND_API_KEY`. Supabase confirmation and password-reset mail is a separate SMTP path and remains unverified; its built-in mailer is restricted to project team addresses and low volume, so configure custom SMTP as documented in [HANDOVER.md](HANDOVER.md#2-supabase-database-auth-storage). A support address may also be the Resend account/inbox address, but it must receive mail or forward to a monitored mailbox. No production Resend delivery or Supabase SMTP settings have been verified, so no score increase is awarded.

**Next gate:** complete provider/owner setup and production deployment, then attach the evidence listed in [release-evidence-template.md](release-evidence-template.md). Re-score only when those artifacts are available.

**Local release check (2026-12-01): PASS.** `npm run release:check` completed successfully in this checkout: platform and text checks, dependency policy, API mutation policy, migration contract (49 migrations), shared and web typechecks, lint, unit tests (245 passed, 1 skipped), production build, and browser artifact secret scan. This validates the local repository pipeline; it does not satisfy the hosted CI or live production gates below.

**Local app/browser audit (2026-12-01):** Chromium, Pixel 7 emulation, and iPhone 14 emulation exercised 149 browser scenarios: 145 passed, 2 were skipped (the database-only lifecycle check and a mobile-only scenario under desktop Chromium), and 2 first-run flakes were isolated. The sponsored-placement fixture used a default port instead of the configured test origin; the layout check encountered a transient local browser network suspension. After correcting the fixture origin and using the shared route-ready retry helper, the ad scenario and all 12 desktop/mobile overflow routes passed on rerun. Signed-in accessibility checks also passed after waiting for interface transitions to settle before scanning. WebKit coverage was unavailable because only Chromium is installed in this environment. No live provider or production-origin journeys were exercised.

This score measures demonstrated release readiness, not file count or planned features. A configured workflow receives partial credit until it produces a passing artifact in its target environment.

## Weighted assessment

| Area | Weight | Score | Evidence and remaining work |
| --- | ---: | ---: | --- |
| Web deployment and PWA | 15 | 14 | Next.js standalone output, Railway/container workflows, health routes, manifest, icons, install metadata, offline support, conservative service worker, and a successful production build are present. Production-origin proof remains. |
| Backend and data | 15 | 12 | Ordered Supabase migrations, RLS-oriented schema, signed uploads, health checks, and a fresh-database CI job exist. A passing clean-runner reset remains required. |
| Security, privacy, and compliance | 15 | 15 | Server-only environment validation, browser/server schema isolation, security headers, centralized same-origin enforcement for browser API mutations, narrowly exempted signed worker/webhook routes, authenticated uploads, account deletion, artifact scans, and server-derived AI authorization context are implemented. |
| Mobile PWA | 24 | 18 | Installable web manifest, phone-first shell, offline fallback, mobile navigation, and responsive layouts are implemented. Production-origin install and real-device buyer/seller proof remain. |
| CI/CD and portability | 12 | 10 | Locked installs and web, browser, database, and container jobs exist with Railway deployment and immutable GHCR release evidence. The complete matrix must pass in GitHub. |
| Marketplace intelligence and integrations | 10 | 9 | Supabase, Stripe, Resend, Meilisearch, OpenAI, and PostHog interfaces exist. Search classifies intent locally and optional-provider failures degrade truthfully without substituting demo inventory in production. Live providers remain unverified. |
| Tests and operational quality | 9 | 7 | Platform verification, encoding checks, typecheck, lint, production builds, unit/E2E coverage, Lighthouse, smoke tooling, and release evidence templates exist. Clean CI and production-origin PWA results remain required. |
| **Total** | **100** | **85** | **Strong conditional candidate; not release-approved yet.** |

## Basis for the 85-point score

The score was raised from **78 to 82** based on implemented and locally evidenced improvements:

- A single-application contract verifies the PWA, backend, and Railway cron runner.
- Production Next.js and mobile-first PWA builds pass.
- AI request context is sanitized and authorization-relevant identity is derived server-side.
- Natural-language search works deterministically without OpenAI; an available model can refine language but cannot invent trusted filters.
- Classification covers category confidence and evidence, budget, condition, fulfillment, seller trust, and safety signals.
- International formatting and bidirectional-layout foundations are represented and tested.

No credit was awarded for unconfigured production providers or unproven production-origin mobile-device journeys.

## Latest reliability implementation

- The header now exposes one Categories control and one Ask AI launcher at each responsive breakpoint; the misleading search-field AI badge was removed.
- Expensive AI routes use a hashed, atomic Supabase rate limiter shared across replicas and fail closed when the limiter is unavailable.
- Readiness reports sanitized required and optional component states with bounded provider checks and a release identifier.
- Public and server environment schemas are separated; the browser artifact scan confirms server-secret identifiers are absent from static chunks.
- Dependency policy, migration verification, artifact scans, immutable container tags, hosted-backend checks, and rollback procedures are release gates.
- Local platform, encoding, migration, typecheck, lint, production web build, dependency-policy, and browser-static secret checks pass.

The score then moved to **85** based on locally demonstrated centralized mutation protection, security-boundary, and truthful-degradation controls. This assessment retains 85 because the repository documents additional release work but does not provide new external release evidence. GitHub, deployment, and real-device PWA evidence remain unawarded.

## Confirmed implementation

- Web targets Railway or a compatible container host. GitHub Pages is intentionally unsupported because the application requires server routes.
- The installable PWA uses the same hosted HTTPS product on mobile browsers and supports offline fallback, camera/photo input, and sharing without a separate native workspace.
- Physical-goods payments remain on Stripe; server secrets are not embedded in browser assets.
- CI covers lint, typecheck, unit tests, browser E2E, Lighthouse/accessibility, web build, container health, fresh Supabase migration, and client secret scanning.
- Railway deploys from the connected GitHub `main` branch; release workflows provide immutable container evidence.
- Ordinary search and Ask AI share a deterministic classifier, keeping discovery useful when OpenAI or Meilisearch is unavailable.

## Path to 90+

| Proof delivered | Points | Target |
| --- | ---: | ---: |
| Clean GitHub CI matrix and fresh database reset | +1 | 86 |
| Healthy HTTPS deployment with DNS, redirects, webhooks, email, search, monitoring, and rollback verified | +2 | 88 |
| Installed PWA on iOS Safari and Android Chrome with real-device journey evidence | +2 | 90 |
| Complete transaction, accessibility, offline, deletion, and AI-quality evidence on mobile devices | +2 | 92 |
| Measured PWA install, update, and return-visit reliability | +2 | 94 |

Scores above 94 are reserved for observed production reliability, store approval, crash-free sessions, performance budgets, incident readiness, and measured user outcomes. Source code alone cannot earn those points.

## Release blockers

- [ ] Confirm owner-controlled provider accounts and production environment variables are configured as described in [HANDOVER.md](HANDOVER.md) and [LAUNCH.md](LAUNCH.md); verify the owner can sign in with Google and access `/admin` after the one-time first-admin bootstrap.
- [ ] Complete GitHub Actions CI passes from a clean checkout with `npm ci`; retain the run/artifact link.
- [ ] Fresh database migration/reset evidence is recorded, and the production migration level matches `supabase/migrations`.
- [ ] Production dependency findings have no unaccepted high/critical risks; exceptions have an owner and expiry.
- [ ] Railway deployment is tied to the reviewed commit; production `/api/health` and `/api/health/ready` checks pass over HTTPS.
- [ ] Supabase redirects, Stripe webhooks/Connect, Meilisearch, Resend, OpenAI, DNS, TLS, monitoring, and rollback are configured and tested.
- [ ] Installed PWA on iOS Safari and Android Chrome passes real-device buyer and seller journeys.
- [ ] Auth, photo listing, search, messaging, favorites, checkout, onboarding, sharing, offline recovery, and account deletion pass on mobile devices.
- [ ] Browser artifacts pass server-secret scans.
- [ ] Privacy disclosures and support details match deployed providers and behavior.

Until these items have linked evidence in a release record, the launch decision remains **conditional / not yet evidenced**.

## Reproducible checks

```bash
npm ci
npm run release:check
npm audit --omit=dev
```

Infrastructure and browser checks run through `.github/workflows/ci.yml`. Record release proof using `docs/release-evidence-template.md`.

## Score policy

- **90–100:** release candidate or measured production maturity.
- **75–89:** conditional; implementation is strong but release evidence is incomplete.
- **50–74:** major readiness gaps.
- **Below 50:** not deployable.

Recalculate only from attached CI, artifact, endpoint, and real-device PWA evidence.
