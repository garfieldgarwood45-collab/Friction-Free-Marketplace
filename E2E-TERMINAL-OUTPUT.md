
# E2E Failure Report

## Resolution Summary

The original run below had 84 failures, mainly because Playwright reused an unrelated Next.js server already listening on port 3001. That server rendered the auth error "Your project's URL and Key are required", which cascaded into missing-page assertions and timeouts. The run also lacked the Playwright WebKit executable.

Fixes applied:
- Playwright now defaults to an isolated server on port 3101 and only reuses a server when `PLAYWRIGHT_REUSE_SERVER=1` is explicitly set.
- Test credentials now override inherited shell environment values.
- E2E runs default to one worker to prevent flaky Next.js dev-server stream aborts; `PLAYWRIGHT_WORKERS` remains configurable.
- Installed the Playwright WebKit browser for this environment.

Post-fix validation:
- `npm --workspace apps/web run test:e2e -- --reporter=list`: 168 passed, 2 skipped, 0 failed (exit code 0).
- `npm run web:lint`: passed.
- `npm run web:typecheck`: passed.
- The Next.js dev server still logs request-abort stream warnings (`ECONNRESET`, digest `4080005453`) during browser navigation. They did not fail tests and are not React error 441.

## Original Full Terminal Output

> web:test:e2e
> npm --workspace apps/web run test:e2e --reporter=list

npm warn Unknown cli config "--reporter". This will stop working in the next major version of npm.

> @ffm/web@0.1.0 test:e2e
> playwright test


Running 170 tests using 2 workers

  ✓    1 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public / has no serious axe violations (463ms)
  ✓    2 [chromium] › tests/e2e/ads.spec.ts:25:3 › sponsored placements › an empty slot renders nothing and stays axe-clean (543ms)
  ✓    3 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /browse has no serious axe violations (1.5s)
  ✓    5 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /search has no serious axe violations (1.3s)
  ✓    6 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /login has no serious axe violations (1.3s)
  ✘    4 [chromium] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot (5.2s)
  ✓    7 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /signup has no serious axe violations (1.2s)
  ✓    9 [chromium] › tests/e2e/ads.spec.ts:67:3 › self-serve advertising › signed-out visitors are asked to sign in before buying an ad (168ms)
  ✓    8 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /pricing has no serious axe violations (889ms)
  ✓   11 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /safety has no serious axe violations (800ms)
  ✓   12 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /privacy has no serious axe violations (848ms)
  ✓   13 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /terms has no serious axe violations (762ms)
  ✓   14 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /how-it-works has no serious axe violations (1.2s)
  ✓   15 [chromium] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /contact has no serious axe violations (798ms)
  ✘   10 [chromium] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads (5.2s)
  ✓   17 [chromium] › tests/e2e/assistant.spec.ts:5:3 › marketplace assistant experience › is not launched from the site header (680ms)
  ✓   16 [chromium] › tests/e2e/a11y.spec.ts:76:3 › accessibility › signed-in routes have no serious axe violations (7.1s)
  ✘   18 [chromium] › tests/e2e/auth.spec.ts:5:3 › auth pages › login page renders email/password form and preserves next route (5.7s)
  ✘   19 [chromium] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user (5.6s)
  ✘   20 [chromium] › tests/e2e/auth.spec.ts:16:3 › auth pages › signup page validates the account creation form shape (5.7s)
  ✓   22 [chromium] › tests/e2e/deployment.spec.ts:5:1 › exposes deployment health and install metadata (46ms)
  ✓   23 [chromium] › tests/e2e/deployment.spec.ts:20:1 › publishes store-required privacy and offline pages (1.2s)
  ✘   24 [chromium] › tests/e2e/deployment.spec.ts:28:1 › does not issue anonymous storage upload tokens (13ms)
  ✓   25 [chromium] › tests/e2e/header.spec.ts:11:3 › header has one clear navigation hierarchy at phone (602ms)
  ✓   26 [chromium] › tests/e2e/header.spec.ts:11:3 › header has one clear navigation hierarchy at tablet (703ms)
  ✓   27 [chromium] › tests/e2e/header.spec.ts:11:3 › header has one clear navigation hierarchy at desktop (586ms)
  ✓   28 [chromium] › tests/e2e/header.spec.ts:11:3 › header has one clear navigation hierarchy at wide desktop (588ms)
  ✓   29 [chromium] › tests/e2e/home.spec.ts:3:1 › home page exposes marketplace navigation (630ms)
  ✓   30 [chromium] › tests/e2e/home.spec.ts:10:1 › keyboard users can bypass navigation (604ms)
  -   31 [chromium] › tests/e2e/home.spec.ts:20:1 › mobile navigation keeps search and primary actions available
  ✘   32 [chromium] › tests/e2e/identity.spec.ts:4:1 › two signed-in users see only their own profile (6.2s)
  ✓   33 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › mobile layout containment › / has no page-level horizontal overflow (552ms)
  ✓   34 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › mobile layout containment › /browse has no page-level horizontal overflow (607ms)
  ✓   35 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › mobile layout containment › /categories has no page-level horizontal overflow (555ms)
  ✓   36 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › mobile layout containment › /pricing has no page-level horizontal overflow (529ms)
  ✓   37 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › mobile layout containment › /safety has no page-level horizontal overflow (116ms)
  ✓   38 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › mobile layout containment › /contact has no page-level horizontal overflow (429ms)
  ✓   39 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › desktop layout containment › / has no page-level horizontal overflow (523ms)
  ✓   40 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › desktop layout containment › /browse has no page-level horizontal overflow (616ms)
  ✓   41 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › desktop layout containment › /categories has no page-level horizontal overflow (537ms)
  ✓   42 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › desktop layout containment › /pricing has no page-level horizontal overflow (534ms)
  ✓   43 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › desktop layout containment › /safety has no page-level horizontal overflow (102ms)
  ✓   44 [chromium] › tests/e2e/layout-alignment.spec.ts:14:7 › desktop layout containment › /contact has no page-level horizontal overflow (540ms)
  ✓   45 [chromium] › tests/e2e/layout-alignment.spec.ts:26:1 › homepage search suggestions stay inside the search panel (584ms)
  -   46 [chromium] › tests/e2e/lifecycle-db.spec.ts:17:3 › lifecycle guards in the database › r10 lifecycle SQL checks all pass
  ✘   47 [chromium] › tests/e2e/marketplace.spec.ts:6:3 › marketplace discovery and listing surfaces › listing search renders filters and active query chips (5.7s)
  ✘   21 [chromium] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft (29.8s)
  ✘   48 [chromium] › tests/e2e/marketplace.spec.ts:16:3 › marketplace discovery and listing surfaces › listing detail exposes favorites and checkout affordances (5.6s)
  ✘   50 [chromium] › tests/e2e/marketplace.spec.ts:25:3 › marketplace discovery and listing surfaces › unauthenticated favorites API is blocked (40ms)
  ✘   51 [chromium] › tests/e2e/marketplace.spec.ts:34:3 › marketplace discovery and listing surfaces › unauthenticated checkout API is blocked (29ms)
  ✓   52 [chromium] › tests/e2e/mobile-layout.spec.ts:19:3 › phone layout › shows the app tab bar and does not scroll sideways (2.3s)
  ✘   49 [chromium] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results (5.6s)
  ✘   54 [chromium] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account (5.9s)
  ✘   53 [chromium] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing (30.0s)
  ✘   56 [chromium] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable (5.6s)
  ✘   55 [chromium] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result (30.0s)
  ✘   58 [chromium] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens (5.8s)
  ✘   57 [chromium] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order (30.0s)
  ✘   59 [chromium] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response (30.0s)
  ✘   61 [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated listing creation access to login (5.6s)
  ✘   62 [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated chat access to login (5.6s)
  ✘   63 [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated offers access to login (5.6s)
  ✘   60 [chromium] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking (30.0s)
  ✘   64 [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated checkout and payments access to login (5.6s)
  ✘   65 [chromium] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking (5.6s)
  ✘   66 [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated admin permissions access to login (5.6s)
  ✘   68 [chromium] › tests/e2e/protected-flows.spec.ts:23:3 › protected flows › admin route keeps requested destination in the login next parameter (5.6s)
  ✓   69 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › / does not overflow a phone viewport (566ms)
  ✓   70 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › /browse does not overflow a phone viewport (550ms)
  ✓   71 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › /search does not overflow a phone viewport (569ms)
  ✓   72 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › /login does not overflow a phone viewport (574ms)
  ✓   73 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › /signup does not overflow a phone viewport (625ms)
  ✓   74 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › /pricing does not overflow a phone viewport (556ms)
  ✓   75 [chromium] › tests/e2e/responsive.spec.ts:9:5 › responsive layout › /safety does not overflow a phone viewport (545ms)
  ✓   76 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › / renders (554ms)
  ✘   77 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /browse renders (5.5s)
  ✘   78 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /search renders (5.6s)
  ✘   79 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /login renders (703ms)
  ✘   80 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /signup renders (613ms)
  ✓   81 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /privacy renders (575ms)
  ✓   82 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /terms renders (557ms)
  ✓   83 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /pricing renders (576ms)
  ✓   84 [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /safety renders (551ms)
  ✘   67 [chromium] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence (30.0s)
  ✓   86 [chromium] › tests/e2e/money-actions.spec.ts:66:3 › money actions › admin dispute routes require a signed-in admin (21ms)
  ✓   87 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public / has no serious axe violations (813ms)
  ✓   88 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /browse has no serious axe violations (1.3s)
  ✓   89 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /search has no serious axe violations (1.3s)
  ✘   85 [chromium] › tests/e2e/smoke.spec.ts:24:3 › public route smoke › protected dashboard sends visitors to login (5.7s)
  ✓   90 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /login has no serious axe violations (1.2s)
  ✓   91 [chromium] › tests/e2e/smoke.spec.ts:30:3 › public route smoke › adapts cleanly between phone and wide desktop viewports (732ms)
  ✓   92 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /signup has no serious axe violations (1.3s)
  ✓   93 [pixel-7] › tests/e2e/ads.spec.ts:25:3 › sponsored placements › an empty slot renders nothing and stays axe-clean (374ms)
  ✓   94 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /pricing has no serious axe violations (1.0s)
  ✓   96 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /safety has no serious axe violations (768ms)
  ✓   97 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /privacy has no serious axe violations (832ms)
  ✓   98 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /terms has no serious axe violations (769ms)
  ✓   99 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /how-it-works has no serious axe violations (1.2s)
  ✘   95 [pixel-7] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot (5.3s)
  ✓  100 [pixel-7] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /contact has no serious axe violations (795ms)
  ✓  102 [pixel-7] › tests/e2e/ads.spec.ts:67:3 › self-serve advertising › signed-out visitors are asked to sign in before buying an ad (165ms)
  ✘  103 [pixel-7] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads (5.2s)
  ✓  101 [pixel-7] › tests/e2e/a11y.spec.ts:76:3 › accessibility › signed-in routes have no serious axe violations (7.1s)
  ✓  105 [pixel-7] › tests/e2e/mobile-layout.spec.ts:19:3 › phone layout › shows the app tab bar and does not scroll sideways (2.3s)
  ✘  104 [pixel-7] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user (5.6s)
  ✘  106 [pixel-7] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing (30.1s)
  ✘  107 [pixel-7] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft (29.8s)
  ✘  108 [pixel-7] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable (5.9s)
  ✘  109 [pixel-7] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results (5.6s)
  ✘  111 [pixel-7] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account (5.9s)
  ✘  110 [pixel-7] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order (30.0s)
  ✘  112 [pixel-7] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result (30.0s)
  ✘  114 [pixel-7] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens (5.7s)
  ✘  113 [pixel-7] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking (30.0s)
  ✘  116 [pixel-7] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking (5.6s)
  ✘  115 [pixel-7] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response (30.0s)
  ✓  118 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public / has no serious axe violations (758ms)
  ✓  119 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /browse has no serious axe violations (1.3s)
  ✓  120 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /search has no serious axe violations (1.3s)
  ✓  121 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /login has no serious axe violations (1.2s)
  ✓  122 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /signup has no serious axe violations (1.2s)
  ✓  123 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /pricing has no serious axe violations (782ms)
  ✓  124 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /safety has no serious axe violations (783ms)
  ✓  125 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /privacy has no serious axe violations (772ms)
  ✓  126 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /terms has no serious axe violations (763ms)
  ✓  127 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /how-it-works has no serious axe violations (1.2s)
  ✓  128 [iphone-14] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /contact has no serious axe violations (808ms)
  ✓  129 [iphone-14] › tests/e2e/a11y.spec.ts:76:3 › accessibility › signed-in routes have no serious axe violations (7.0s)
  ✓  130 [iphone-14] › tests/e2e/ads.spec.ts:25:3 › sponsored placements › an empty slot renders nothing and stays axe-clean (365ms)
  ✘  117 [pixel-7] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence (30.0s)
  ✓  132 [pixel-7] › tests/e2e/money-actions.spec.ts:66:3 › money actions › admin dispute routes require a signed-in admin (20ms)
  ✘  131 [iphone-14] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot (5.1s)
  ✓  134 [iphone-14] › tests/e2e/ads.spec.ts:67:3 › self-serve advertising › signed-out visitors are asked to sign in before buying an ad (138ms)
  ✘  133 [iphone-14] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user (5.6s)
  ✘  135 [iphone-14] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads (5.1s)
  ✓  137 [iphone-14] › tests/e2e/mobile-layout.spec.ts:19:3 › phone layout › shows the app tab bar and does not scroll sideways (2.3s)
  ✘  136 [iphone-14] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft (29.8s)
  ✘  138 [iphone-14] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing (30.0s)
  ✘  139 [iphone-14] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results (5.5s)
  ✘  140 [iphone-14] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable (5.6s)
  ✘  141 [iphone-14] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account (5.9s)
  ✘  142 [iphone-14] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order (30.0s)
  ✘  143 [iphone-14] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result (30.0s)
  ✘  145 [iphone-14] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens (5.7s)
  ✘  144 [iphone-14] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking (30.0s)
  ✘  147 [iphone-14] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking (5.6s)
  ✘  146 [iphone-14] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response (30.0s)
  ✘  149 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public / has no serious axe violations (1ms)
  ✘  150 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /browse has no serious axe violations (0ms)
  ✘  151 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /search has no serious axe violations (1ms)
  ✘  152 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /login has no serious axe violations (1ms)
  ✘  153 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /signup has no serious axe violations (1ms)
  ✘  154 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /pricing has no serious axe violations (0ms)
  ✘  155 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /safety has no serious axe violations (1ms)
  ✘  156 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /privacy has no serious axe violations (0ms)
  ✘  157 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /terms has no serious axe violations (1ms)
  ✘  158 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /how-it-works has no serious axe violations (0ms)
  ✘  159 [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /contact has no serious axe violations (1ms)
  ✘  160 [iphone-webkit] › tests/e2e/a11y.spec.ts:76:3 › accessibility › signed-in routes have no serious axe violations (1ms)
  ✘  161 [iphone-webkit] › tests/e2e/ads.spec.ts:25:3 › sponsored placements › an empty slot renders nothing and stays axe-clean (1ms)
  ✘  162 [iphone-webkit] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot (1ms)
  ✘  163 [iphone-webkit] › tests/e2e/ads.spec.ts:67:3 › self-serve advertising › signed-out visitors are asked to sign in before buying an ad (1ms)
  ✘  164 [iphone-webkit] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads (1ms)
  ✘  165 [iphone-webkit] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order (1ms)
  ✘  166 [iphone-webkit] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking (1ms)
  ✘  167 [iphone-webkit] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking (0ms)
  ✘  168 [iphone-webkit] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence (1ms)
  ✓  169 [iphone-webkit] › tests/e2e/money-actions.spec.ts:66:3 › money actions › admin dispute routes require a signed-in admin (20ms)
  ✘  148 [iphone-14] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence (30.0s)
  ✓  170 [iphone-14] › tests/e2e/money-actions.spec.ts:66:3 › money actions › admin dispute routes require a signed-in admin (20ms)


  1) [chromium] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 

    Error: expect(locator).toBeVisible() failed

    Locator: locator('[data-ad-slot="home_top_banner"]')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" locator('[data-ad-slot="home_top_banner"]') with timeout 5000ms
      - waiting for locator('[data-ad-slot="home_top_banner"]')


      43 |     await page.goto("/", { waitUntil: "domcontentloaded" });
      44 |     const slot = page.locator('[data-ad-slot="home_top_banner"]');
    > 45 |     await expect(slot).toBeVisible();
         |                        ^
      46 |     await expect(slot.getByText("Sponsored", { exact: true })).toBeVisible();
      47 |     await expectNoSeriousViolations(page);
      48 |     mkdirSync(shotDir, { recursive: true });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/ads.spec.ts:45:24

    Error Context: test-results/ads-sponsored-placements-a-aee98--Sponsored-on-the-home-slot-chromium/error-context.md

  2) [chromium] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 

    Error: expect(locator).toBeVisible() failed

    Locator: locator('form[data-hydrated="true"]')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" locator('form[data-hydrated="true"]') with timeout 5000ms
      - waiting for locator('form[data-hydrated="true"]')


      90 |     await expect(page.getByRole("heading", { level: 1, name: /local buyers/i })).toBeVisible();
      91 |     // Interact only after React has hydrated the form, or the file input has no change handler yet.
    > 92 |     await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
         |                                                              ^
      93 |
      94 |     await page.getByLabel(/Search inline/).check();
      95 |     await page.getByLabel("Ad image").setInputFiles({ name: "banner.png", mimeType: "image/png", buffer: PNG });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/ads.spec.ts:92:62

    Error Context: test-results/ads-self-serve-advertising-5dc1b-pe-Checkout-and-sees-My-ads-chromium/error-context.md

  3) [chromium] › tests/e2e/auth.spec.ts:5:3 › auth pages › login page renders email/password form and preserves next route 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /log in to your account/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /log in to your account/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /log in to your account/i })


       7 |     await waitForAppReady(page);
       8 |
    >  9 |     await expect(page.getByRole("heading", { name: /log in to your account/i })).toBeVisible();
         |                                                                                  ^
      10 |     await expect(page.getByLabel("Email")).toBeVisible();
      11 |     await expect(page.getByLabel("Password")).toBeVisible();
      12 |     await expect(page.locator("form").filter({ hasText: "Email" }).locator('input[name="next"]')).toHaveValue("/dashboard/messages");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/auth.spec.ts:9:82

    Error Context: test-results/auth-auth-pages-login-page-ba19e-rm-and-preserves-next-route-chromium/error-context.md

  4) [chromium] › tests/e2e/auth.spec.ts:16:3 › auth pages › signup page validates the account creation form shape 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /create account/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /create account/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /create account/i })


      18 |     await waitForAppReady(page);
      19 |
    > 20 |     await expect(page.getByRole("heading", { name: /create account/i })).toBeVisible();
         |                                                                          ^
      21 |     await expect(page.getByLabel("Display name")).toBeVisible();
      22 |     await expect(page.getByLabel("Email")).toBeVisible();
      23 |     await expect(page.getByLabel("Password")).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/auth.spec.ts:20:74

    Error Context: test-results/auth-auth-pages-signup-pag-320d5-account-creation-form-shape-chromium/error-context.md

  5) [chromium] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user 

    Error: expect(locator).toBeVisible() failed

    Locator: getByLabel('Display name')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByLabel('Display name') with timeout 5000ms
      - waiting for getByLabel('Display name')


       5 |   test("signup form and account profile stay on the signed-in user", async ({ browser, page }) => {
       6 |     await page.goto("/signup");
    >  7 |     await expect(page.getByLabel("Display name")).toBeVisible();
         |                                                   ^
       8 |     await expect(page.getByLabel("Email")).toBeVisible();
       9 |     await page.getByLabel("Display name").fill("Casey Buyer");
      10 |     await page.getByLabel("Email").fill("casey@example.com");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:7:51

    Error Context: test-results/core-flows-core-marketplac-e5bc7--stay-on-the-signed-in-user-chromium/error-context.md

  6) [chromium] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft 

    Error: Test timeout of 30000ms exceeded

      29 |       await page.getByRole("button", { name: "Details", exact: true }).click();
      30 |       await expect(page.getByLabel(/^Title/)).toBeVisible({ timeout: 1_000 });
    > 31 |     }).toPass();
         |        ^
      32 |     await page.getByLabel(/^Title/).fill("Oak writing desk");
      33 |     await expect(page.getByLabel(/^Title/)).toHaveValue("Oak writing desk");
      34 |     await context.close();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:31:8

    Error Context: test-results/core-flows-core-marketplac-2fe17-isting-form-accepts-a-draft-chromium/error-context.md

  7) [chromium] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /bike|road|listing|search/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /bike|road|listing|search/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /bike|road|listing|search/i }).first()


      37 |   test("search shows marketplace results", async ({ page }) => {
      38 |     await page.goto("/search?q=bike");
    > 39 |     await expect(page.getByRole("heading", { name: /bike|road|listing|search/i }).first()).toBeVisible();
         |                                                                                            ^
      40 |   });
      41 |
      42 |   test("messages, offers, and orders stay empty for a new account", async ({ browser }) => {
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:39:92

    Error Context: test-results/core-flows-core-marketplac-62cd7-h-shows-marketplace-results-chromium/error-context.md

  8) [chromium] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /offers/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /offers/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /offers/i }).first()


      47 |     await expect(page.getByText(/sign in to open conversations/i)).toHaveCount(0);
      48 |     await openPath(page, "/dashboard/offers");
    > 49 |     await expect(page.getByRole("heading", { name: /offers/i }).first()).toBeVisible();
         |                                                                          ^
      50 |     await openPath(page, "/dashboard/sales");
      51 |     await expect(page.getByText(/no sales yet/i)).toBeVisible();
      52 |     await openPath(page, "/dashboard/purchases");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:49:74

    Error Context: test-results/core-flows-core-marketplac-b3660-tay-empty-for-a-new-account-chromium/error-context.md

  9) [chromium] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result 

    Test timeout of 30000ms exceeded.

    Error: locator.fill: Test ended.
    Call log:
      - waiting for getByLabel('Review')


      62 |     const page = await context.newPage();
      63 |     await page.goto("/dashboard/purchases");
    > 64 |     await page.getByLabel("Review").fill("The handoff was clear and the item matched the listing.");
         |                                     ^
      65 |     await page.getByRole("button", { name: "Submit review" }).click();
      66 |     await expect(page.getByText("Review saved for this order.")).toBeVisible();
      67 |     await page.getByText("Problem with this order?").first().click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:64:37

    Error Context: test-results/core-flows-core-marketplac-65494-ms-report-the-mocked-result-chromium/error-context.md

  10) [chromium] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /road bike/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /road bike/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /road bike/i })


      82 |     await openPath(page, "/listings/verified-road-bike");
      83 |     expect(policy).toContain("https://js.stripe.com");
    > 84 |     await expect(page.getByRole("heading", { name: /road bike/i })).toBeVisible();
         |                                                                     ^
      85 |     const script = page.locator("script[src='https://js.stripe.com/v3/']");
      86 |     await expect(script).toHaveCount(0);
      87 |     expect(await page.locator("html").getAttribute("data-nonce")).toBeNull();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:84:69

    Error Context: test-results/core-flows-core-marketplac-82363--policy-when-checkout-opens-chromium/error-context.md

  11) [chromium] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for getByRole('button', { name: 'Buy', exact: true })


      109 |     // Wait for the page to be ready so a first-hit dev compile cannot re-render the sheet mid-click.
      110 |     await openPath(page, "/listings/verified-road-bike");
    > 111 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
          |                                                                  ^
      112 |     await page.getByRole("button", { name: "Preview test authorization" }).click();
      113 |     await expect(page.getByText("txn_test_escrow")).toBeVisible();
      114 |     await expect(page.getByText(/no charge was made/i)).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:111:66

    Error Context: test-results/core-flows-core-marketplac-50ee1-mocked-Stripe-test-response-chromium/error-context.md

  12) [chromium] › tests/e2e/deployment.spec.ts:28:1 › does not issue anonymous storage upload tokens 

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: 401
    Received: 500

      34 |     }
      35 |   });
    > 36 |   expect(response.status()).toBe(401);
         |                             ^
      37 | });
      38 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/deployment.spec.ts:36:29

    Error Context: test-results/deployment-does-not-issue-anonymous-storage-upload-tokens-chromium/error-context.md

  13) [chromium] › tests/e2e/identity.spec.ts:4:1 › two signed-in users see only their own profile ─

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /Alice Buyer's overview/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /Alice Buyer's overview/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /Alice Buyer's overview/i })


      14 |   await openPath(bobPage, "/dashboard");
      15 |
    > 16 |   await expect(alicePage.getByRole("heading", { name: /Alice Buyer's overview/i })).toBeVisible();
         |                                                                                     ^
      17 |   await expect(bobPage.getByRole("heading", { name: /Bob Seller's overview/i })).toBeVisible();
      18 |   await expect(alicePage.getByText("Bob Seller")).toHaveCount(0);
      19 |   await expect(bobPage.getByText("Alice Buyer")).toHaveCount(0);
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/identity.spec.ts:16:85

    Error Context: test-results/identity-two-signed-in-users-see-only-their-own-profile-chromium/error-context.md

  14) [chromium] › tests/e2e/marketplace.spec.ts:6:3 › marketplace discovery and listing surfaces › listing search renders filters and active query chips 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /search listings/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /search listings/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /search listings/i })


       7 |     await page.goto("/search?q=camera&category=electronics&minSellerTrust=80");
       8 |
    >  9 |     await expect(page.getByRole("heading", { name: /search listings/i })).toBeVisible();
         |                                                                           ^
      10 |     await expect(page.locator("#main-content").getByPlaceholder(/search listings/i)).toHaveValue("camera");
      11 |     await expect(page.getByText("Search: camera")).toBeVisible();
      12 |     await expect(page.getByText("Category: Electronics")).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/marketplace.spec.ts:9:75

    Error Context: test-results/marketplace-marketplace-di-593f9-ters-and-active-query-chips-chromium/error-context.md

  15) [chromium] › tests/e2e/marketplace.spec.ts:16:3 › marketplace discovery and listing surfaces › listing detail exposes favorites and checkout affordances 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('button', { name: /live favorite|save listing|saved/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('button', { name: /live favorite|save listing|saved/i }) with timeout 5000ms
      - waiting for getByRole('button', { name: /live favorite|save listing|saved/i })


      17 |     await page.goto("/listings/verified-road-bike");
      18 |
    > 19 |     await expect(page.getByRole("button", { name: /live favorite|save listing|saved/i })).toBeVisible();
         |                                                                                           ^
      20 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
      21 |     await expect(page.getByRole("button", { name: /preview test authorization/i })).toBeVisible();
      22 |     await expect(page.getByRole("link", { name: /log in to message/i })).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/marketplace.spec.ts:19:91

    Error Context: test-results/marketplace-marketplace-di-ceda9-es-and-checkout-affordances-chromium/error-context.md

  16) [chromium] › tests/e2e/marketplace.spec.ts:25:3 › marketplace discovery and listing surfaces › unauthenticated favorites API is blocked 

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: 401
    Received: 500

      28 |     });
      29 |
    > 30 |     expect(response.status()).toBe(401);
         |                               ^
      31 |     await expect(response.json()).resolves.toEqual({ error: "Sign in to manage favorites." });
      32 |   });
      33 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/marketplace.spec.ts:30:31

    Error Context: test-results/marketplace-marketplace-di-40a70-ed-favorites-API-is-blocked-chromium/error-context.md

  17) [chromium] › tests/e2e/marketplace.spec.ts:34:3 › marketplace discovery and listing surfaces › unauthenticated checkout API is blocked 

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: 401
    Received: 500

      38 |     });
      39 |
    > 40 |     expect(response.status()).toBe(401);
         |                               ^
      41 |   });
      42 | });
      43 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/marketplace.spec.ts:40:31

    Error Context: test-results/marketplace-marketplace-di-7990c-ted-checkout-API-is-blocked-chromium/error-context.md

  18) [chromium] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for getByRole('button', { name: 'Buy', exact: true })


      35 |     await expect(page.getByRole("button", { name: "Back" })).toBeVisible();
      36 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-listing-390.png"), fullPage: false });
    > 37 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
         |                                                                  ^
      38 |     await expect(page.getByRole("button", { name: "Preview test authorization" })).toBeVisible();
      39 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-checkout-390.png"), fullPage: false });
      40 |     await page.context().addCookies([{ name: "ffm-e2e-user", value: "alice", url: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001" }]);
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/mobile-layout.spec.ts:37:66

    Error Context: test-results/mobile-layout-phone-layout-6412e-kout-reachable-on-a-listing-chromium/error-context.md

  19) [chromium] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('button', { name: 'Photos', exact: true })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('button', { name: 'Photos', exact: true }) with timeout 5000ms
      - waiting for getByRole('button', { name: 'Photos', exact: true })


      49 |     await page.context().addCookies([{ name: "ffm-e2e-user", value: "bob", url: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001" }]);
      50 |     await openPath(page, "/dashboard/listings/create");
    > 51 |     await expect(page.getByRole("button", { name: "Photos", exact: true })).toBeVisible();
         |                                                                             ^
      52 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-sell-390.png"), fullPage: false });
      53 |   });
      54 | });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/mobile-layout.spec.ts:51:77

    Error Context: test-results/mobile-layout-phone-layout-2a4a5-ate-listing-steps-reachable-chromium/error-context.md

  20) [chromium] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Release funds' }).first()


       9 |     const page = await context.newPage();
      10 |     await page.goto("/dashboard/purchases");
    > 11 |     await page.getByRole("button", { name: "Release funds" }).first().click();
         |                                                                       ^
      12 |     await page.getByRole("button", { name: "Confirm release" }).click();
      13 |     await expect(page.getByText("Release submitted.")).toBeVisible();
      14 |     await context.close();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:11:71

    Error Context: test-results/money-actions-money-action-a5ce4-and-delivery-from-the-order-chromium/error-context.md

  21) [chromium] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Ship' })


      22 |     const page = await context.newPage();
      23 |     await page.goto("/dashboard/sales");
    > 24 |     await page.getByRole("button", { name: "Ship" }).click();
         |                                                      ^
      25 |     await page.getByLabel("Carrier").fill("UPS");
      26 |     await page.getByLabel("Tracking number").fill("1Z999");
      27 |     await page.getByRole("button", { name: "Confirm shipment" }).click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:24:54

    Error Context: test-results/money-actions-money-action-bd485-t-with-carrier-and-tracking-chromium/error-context.md

  22) [chromium] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 

    Error: expect(locator).toBeVisible() failed

    Locator: getByText(/Accept by /)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByText(/Accept by /) with timeout 5000ms
      - waiting for getByText(/Accept by /)


      39 |     const page = await context.newPage();
      40 |     await page.goto("/dashboard/sales");
    > 41 |     await expect(page.getByText(/Accept by /)).toBeVisible();
         |                                                ^
      42 |     await page.getByRole("button", { name: "Mark handed over" }).click();
      43 |     await expect(page.getByText("Do not enter a tracking number")).toBeVisible();
      44 |     await page.getByRole("button", { name: "Confirm handoff" }).click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:41:48

    Error Context: test-results/money-actions-money-action-767f4-up-handoff-without-tracking-chromium/error-context.md

  23) [chromium] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Confirm pickup' })


      54 |     const page = await context.newPage();
      55 |     await page.goto("/dashboard/purchases");
    > 56 |     await page.getByRole("button", { name: "Confirm pickup" }).click();
         |                                                                ^
      57 |     await page.getByRole("dialog").getByRole("button", { name: "Confirm pickup" }).click();
      58 |     await expect(page.getByText("Delivery submitted.")).toBeVisible();
      59 |     await expect(page.getByText("Add dispute evidence")).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:56:64

    Error Context: test-results/money-actions-money-action-15124-can-submit-dispute-evidence-chromium/error-context.md

  24) [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated listing creation access to login 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /log in to your account/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /log in to your account/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /log in to your account/i })


      17 |       await expect(page.getByRole("heading", {
      18 |         name: label === "admin permissions" ? /sign in to the admin console/i : /log in to your account/i
    > 19 |       })).toBeVisible();
         |           ^
      20 |     });
      21 |   }
      22 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/protected-flows.spec.ts:19:11

    Error Context: test-results/protected-flows-protected--bf58a-ng-creation-access-to-login-chromium/error-context.md

  25) [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated chat access to login 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /log in to your account/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /log in to your account/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /log in to your account/i })


      17 |       await expect(page.getByRole("heading", {
      18 |         name: label === "admin permissions" ? /sign in to the admin console/i : /log in to your account/i
    > 19 |       })).toBeVisible();
         |           ^
      20 |     });
      21 |   }
      22 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/protected-flows.spec.ts:19:11

    Error Context: test-results/protected-flows-protected--44dea-icated-chat-access-to-login-chromium/error-context.md

  26) [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated offers access to login 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /log in to your account/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /log in to your account/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /log in to your account/i })


      17 |       await expect(page.getByRole("heading", {
      18 |         name: label === "admin permissions" ? /sign in to the admin console/i : /log in to your account/i
    > 19 |       })).toBeVisible();
         |           ^
      20 |     });
      21 |   }
      22 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/protected-flows.spec.ts:19:11

    Error Context: test-results/protected-flows-protected--733ee-ated-offers-access-to-login-chromium/error-context.md

  27) [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated checkout and payments access to login 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /log in to your account/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /log in to your account/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /log in to your account/i })


      17 |       await expect(page.getByRole("heading", {
      18 |         name: label === "admin permissions" ? /sign in to the admin console/i : /log in to your account/i
    > 19 |       })).toBeVisible();
         |           ^
      20 |     });
      21 |   }
      22 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/protected-flows.spec.ts:19:11

    Error Context: test-results/protected-flows-protected--69241-nd-payments-access-to-login-chromium/error-context.md

  28) [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated admin permissions access to login 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /sign in to the admin console/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /sign in to the admin console/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /sign in to the admin console/i })


      17 |       await expect(page.getByRole("heading", {
      18 |         name: label === "admin permissions" ? /sign in to the admin console/i : /log in to your account/i
    > 19 |       })).toBeVisible();
         |           ^
      20 |     });
      21 |   }
      22 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/protected-flows.spec.ts:19:11

    Error Context: test-results/protected-flows-protected--2f2d8-permissions-access-to-login-chromium/error-context.md

  29) [chromium] › tests/e2e/protected-flows.spec.ts:23:3 › protected flows › admin route keeps requested destination in the login next parameter 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /sign in to the admin console/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /sign in to the admin console/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /sign in to the admin console/i })


      25 |
      26 |     await expect(page).toHaveURL(/\/login\?next=%2Fadmin%2Fusers/);
    > 27 |     await expect(page.getByRole("heading", { name: /sign in to the admin console/i })).toBeVisible();
         |                                                                                        ^
      28 |     await expect(page.getByText(/new marketplace accounts do not receive admin access/i)).toBeVisible();
      29 |   });
      30 | });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/protected-flows.spec.ts:27:88

    Error Context: test-results/protected-flows-protected--02ad4-in-the-login-next-parameter-chromium/error-context.md

  30) [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /browse renders ─────────────

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /search listings/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /search listings/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /search listings/i }).first()


      18 |       const response = await page.goto(route.path);
      19 |       expect(response?.ok()).toBeTruthy();
    > 20 |       await expect(page.getByRole("heading", { name: route.heading }).first()).toBeVisible();
         |                                                                                ^
      21 |     });
      22 |   }
      23 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/smoke.spec.ts:20:80

    Error Context: test-results/smoke-public-route-smoke-browse-renders-chromium/error-context.md

  31) [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /search renders ─────────────

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /search listings/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /search listings/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /search listings/i }).first()


      18 |       const response = await page.goto(route.path);
      19 |       expect(response?.ok()).toBeTruthy();
    > 20 |       await expect(page.getByRole("heading", { name: route.heading }).first()).toBeVisible();
         |                                                                                ^
      21 |     });
      22 |   }
      23 |
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/smoke.spec.ts:20:80

    Error Context: test-results/smoke-public-route-smoke-search-renders-chromium/error-context.md

  32) [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /login renders ──────────────

    Error: expect(received).toBeTruthy()

    Received: false

      17 |     test(`${route.path} renders`, async ({ page }) => {
      18 |       const response = await page.goto(route.path);
    > 19 |       expect(response?.ok()).toBeTruthy();
         |                              ^
      20 |       await expect(page.getByRole("heading", { name: route.heading }).first()).toBeVisible();
      21 |     });
      22 |   }
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/smoke.spec.ts:19:30

    Error Context: test-results/smoke-public-route-smoke-login-renders-chromium/error-context.md

  33) [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /signup renders ─────────────

    Error: expect(received).toBeTruthy()

    Received: false

      17 |     test(`${route.path} renders`, async ({ page }) => {
      18 |       const response = await page.goto(route.path);
    > 19 |       expect(response?.ok()).toBeTruthy();
         |                              ^
      20 |       await expect(page.getByRole("heading", { name: route.heading }).first()).toBeVisible();
      21 |     });
      22 |   }
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/smoke.spec.ts:19:30

    Error Context: test-results/smoke-public-route-smoke-signup-renders-chromium/error-context.md

  34) [chromium] › tests/e2e/smoke.spec.ts:24:3 › public route smoke › protected dashboard sends visitors to login 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /log in/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /log in/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /log in/i })


      25 |     await page.goto("/dashboard");
      26 |     await expect(page).toHaveURL(/\/login\?next=/);
    > 27 |     await expect(page.getByRole("heading", { name: /log in/i })).toBeVisible();
         |                                                                  ^
      28 |   });
      29 |
      30 |   test("adapts cleanly between phone and wide desktop viewports", async ({ page }) => {
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/smoke.spec.ts:27:66

    Error Context: test-results/smoke-public-route-smoke-p-70f28-ard-sends-visitors-to-login-chromium/error-context.md

  35) [pixel-7] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 

    Error: expect(locator).toBeVisible() failed

    Locator: locator('[data-ad-slot="home_top_banner"]')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" locator('[data-ad-slot="home_top_banner"]') with timeout 5000ms
      - waiting for locator('[data-ad-slot="home_top_banner"]')


      43 |     await page.goto("/", { waitUntil: "domcontentloaded" });
      44 |     const slot = page.locator('[data-ad-slot="home_top_banner"]');
    > 45 |     await expect(slot).toBeVisible();
         |                        ^
      46 |     await expect(slot.getByText("Sponsored", { exact: true })).toBeVisible();
      47 |     await expectNoSeriousViolations(page);
      48 |     mkdirSync(shotDir, { recursive: true });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/ads.spec.ts:45:24

    Error Context: test-results/ads-sponsored-placements-a-aee98--Sponsored-on-the-home-slot-pixel-7/error-context.md

  36) [pixel-7] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 

    Error: expect(locator).toBeVisible() failed

    Locator: locator('form[data-hydrated="true"]')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" locator('form[data-hydrated="true"]') with timeout 5000ms
      - waiting for locator('form[data-hydrated="true"]')


      90 |     await expect(page.getByRole("heading", { level: 1, name: /local buyers/i })).toBeVisible();
      91 |     // Interact only after React has hydrated the form, or the file input has no change handler yet.
    > 92 |     await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
         |                                                              ^
      93 |
      94 |     await page.getByLabel(/Search inline/).check();
      95 |     await page.getByLabel("Ad image").setInputFiles({ name: "banner.png", mimeType: "image/png", buffer: PNG });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/ads.spec.ts:92:62

    Error Context: test-results/ads-self-serve-advertising-5dc1b-pe-Checkout-and-sees-My-ads-pixel-7/error-context.md

  37) [pixel-7] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user 

    Error: expect(locator).toBeVisible() failed

    Locator: getByLabel('Display name')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByLabel('Display name') with timeout 5000ms
      - waiting for getByLabel('Display name')


       5 |   test("signup form and account profile stay on the signed-in user", async ({ browser, page }) => {
       6 |     await page.goto("/signup");
    >  7 |     await expect(page.getByLabel("Display name")).toBeVisible();
         |                                                   ^
       8 |     await expect(page.getByLabel("Email")).toBeVisible();
       9 |     await page.getByLabel("Display name").fill("Casey Buyer");
      10 |     await page.getByLabel("Email").fill("casey@example.com");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:7:51

    Error Context: test-results/core-flows-core-marketplac-e5bc7--stay-on-the-signed-in-user-pixel-7/error-context.md

  38) [pixel-7] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft 

    Error: Test timeout of 30000ms exceeded

      29 |       await page.getByRole("button", { name: "Details", exact: true }).click();
      30 |       await expect(page.getByLabel(/^Title/)).toBeVisible({ timeout: 1_000 });
    > 31 |     }).toPass();
         |        ^
      32 |     await page.getByLabel(/^Title/).fill("Oak writing desk");
      33 |     await expect(page.getByLabel(/^Title/)).toHaveValue("Oak writing desk");
      34 |     await context.close();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:31:8

    Error Context: test-results/core-flows-core-marketplac-2fe17-isting-form-accepts-a-draft-pixel-7/error-context.md

  39) [pixel-7] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /bike|road|listing|search/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /bike|road|listing|search/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /bike|road|listing|search/i }).first()


      37 |   test("search shows marketplace results", async ({ page }) => {
      38 |     await page.goto("/search?q=bike");
    > 39 |     await expect(page.getByRole("heading", { name: /bike|road|listing|search/i }).first()).toBeVisible();
         |                                                                                            ^
      40 |   });
      41 |
      42 |   test("messages, offers, and orders stay empty for a new account", async ({ browser }) => {
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:39:92

    Error Context: test-results/core-flows-core-marketplac-62cd7-h-shows-marketplace-results-pixel-7/error-context.md

  40) [pixel-7] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /offers/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /offers/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /offers/i }).first()


      47 |     await expect(page.getByText(/sign in to open conversations/i)).toHaveCount(0);
      48 |     await openPath(page, "/dashboard/offers");
    > 49 |     await expect(page.getByRole("heading", { name: /offers/i }).first()).toBeVisible();
         |                                                                          ^
      50 |     await openPath(page, "/dashboard/sales");
      51 |     await expect(page.getByText(/no sales yet/i)).toBeVisible();
      52 |     await openPath(page, "/dashboard/purchases");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:49:74

    Error Context: test-results/core-flows-core-marketplac-b3660-tay-empty-for-a-new-account-pixel-7/error-context.md

  41) [pixel-7] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result 

    Test timeout of 30000ms exceeded.

    Error: locator.fill: Test ended.
    Call log:
      - waiting for getByLabel('Review')


      62 |     const page = await context.newPage();
      63 |     await page.goto("/dashboard/purchases");
    > 64 |     await page.getByLabel("Review").fill("The handoff was clear and the item matched the listing.");
         |                                     ^
      65 |     await page.getByRole("button", { name: "Submit review" }).click();
      66 |     await expect(page.getByText("Review saved for this order.")).toBeVisible();
      67 |     await page.getByText("Problem with this order?").first().click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:64:37

    Error Context: test-results/core-flows-core-marketplac-65494-ms-report-the-mocked-result-pixel-7/error-context.md

  42) [pixel-7] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /road bike/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /road bike/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /road bike/i })


      82 |     await openPath(page, "/listings/verified-road-bike");
      83 |     expect(policy).toContain("https://js.stripe.com");
    > 84 |     await expect(page.getByRole("heading", { name: /road bike/i })).toBeVisible();
         |                                                                     ^
      85 |     const script = page.locator("script[src='https://js.stripe.com/v3/']");
      86 |     await expect(script).toHaveCount(0);
      87 |     expect(await page.locator("html").getAttribute("data-nonce")).toBeNull();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:84:69

    Error Context: test-results/core-flows-core-marketplac-82363--policy-when-checkout-opens-pixel-7/error-context.md

  43) [pixel-7] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for getByRole('button', { name: 'Buy', exact: true })


      109 |     // Wait for the page to be ready so a first-hit dev compile cannot re-render the sheet mid-click.
      110 |     await openPath(page, "/listings/verified-road-bike");
    > 111 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
          |                                                                  ^
      112 |     await page.getByRole("button", { name: "Preview test authorization" }).click();
      113 |     await expect(page.getByText("txn_test_escrow")).toBeVisible();
      114 |     await expect(page.getByText(/no charge was made/i)).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:111:66

    Error Context: test-results/core-flows-core-marketplac-50ee1-mocked-Stripe-test-response-pixel-7/error-context.md

  44) [pixel-7] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for getByRole('button', { name: 'Buy', exact: true })


      35 |     await expect(page.getByRole("button", { name: "Back" })).toBeVisible();
      36 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-listing-390.png"), fullPage: false });
    > 37 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
         |                                                                  ^
      38 |     await expect(page.getByRole("button", { name: "Preview test authorization" })).toBeVisible();
      39 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-checkout-390.png"), fullPage: false });
      40 |     await page.context().addCookies([{ name: "ffm-e2e-user", value: "alice", url: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001" }]);
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/mobile-layout.spec.ts:37:66

    Error Context: test-results/mobile-layout-phone-layout-6412e-kout-reachable-on-a-listing-pixel-7/error-context.md

  45) [pixel-7] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('button', { name: 'Photos', exact: true })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('button', { name: 'Photos', exact: true }) with timeout 5000ms
      - waiting for getByRole('button', { name: 'Photos', exact: true })


      49 |     await page.context().addCookies([{ name: "ffm-e2e-user", value: "bob", url: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001" }]);
      50 |     await openPath(page, "/dashboard/listings/create");
    > 51 |     await expect(page.getByRole("button", { name: "Photos", exact: true })).toBeVisible();
         |                                                                             ^
      52 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-sell-390.png"), fullPage: false });
      53 |   });
      54 | });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/mobile-layout.spec.ts:51:77

    Error Context: test-results/mobile-layout-phone-layout-2a4a5-ate-listing-steps-reachable-pixel-7/error-context.md

  46) [pixel-7] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Release funds' }).first()


       9 |     const page = await context.newPage();
      10 |     await page.goto("/dashboard/purchases");
    > 11 |     await page.getByRole("button", { name: "Release funds" }).first().click();
         |                                                                       ^
      12 |     await page.getByRole("button", { name: "Confirm release" }).click();
      13 |     await expect(page.getByText("Release submitted.")).toBeVisible();
      14 |     await context.close();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:11:71

    Error Context: test-results/money-actions-money-action-a5ce4-and-delivery-from-the-order-pixel-7/error-context.md

  47) [pixel-7] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Ship' })


      22 |     const page = await context.newPage();
      23 |     await page.goto("/dashboard/sales");
    > 24 |     await page.getByRole("button", { name: "Ship" }).click();
         |                                                      ^
      25 |     await page.getByLabel("Carrier").fill("UPS");
      26 |     await page.getByLabel("Tracking number").fill("1Z999");
      27 |     await page.getByRole("button", { name: "Confirm shipment" }).click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:24:54

    Error Context: test-results/money-actions-money-action-bd485-t-with-carrier-and-tracking-pixel-7/error-context.md

  48) [pixel-7] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 

    Error: expect(locator).toBeVisible() failed

    Locator: getByText(/Accept by /)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByText(/Accept by /) with timeout 5000ms
      - waiting for getByText(/Accept by /)


      39 |     const page = await context.newPage();
      40 |     await page.goto("/dashboard/sales");
    > 41 |     await expect(page.getByText(/Accept by /)).toBeVisible();
         |                                                ^
      42 |     await page.getByRole("button", { name: "Mark handed over" }).click();
      43 |     await expect(page.getByText("Do not enter a tracking number")).toBeVisible();
      44 |     await page.getByRole("button", { name: "Confirm handoff" }).click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:41:48

    Error Context: test-results/money-actions-money-action-767f4-up-handoff-without-tracking-pixel-7/error-context.md

  49) [pixel-7] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Confirm pickup' })


      54 |     const page = await context.newPage();
      55 |     await page.goto("/dashboard/purchases");
    > 56 |     await page.getByRole("button", { name: "Confirm pickup" }).click();
         |                                                                ^
      57 |     await page.getByRole("dialog").getByRole("button", { name: "Confirm pickup" }).click();
      58 |     await expect(page.getByText("Delivery submitted.")).toBeVisible();
      59 |     await expect(page.getByText("Add dispute evidence")).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:56:64

    Error Context: test-results/money-actions-money-action-15124-can-submit-dispute-evidence-pixel-7/error-context.md

  50) [iphone-14] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 

    Error: expect(locator).toBeVisible() failed

    Locator: locator('[data-ad-slot="home_top_banner"]')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" locator('[data-ad-slot="home_top_banner"]') with timeout 5000ms
      - waiting for locator('[data-ad-slot="home_top_banner"]')


      43 |     await page.goto("/", { waitUntil: "domcontentloaded" });
      44 |     const slot = page.locator('[data-ad-slot="home_top_banner"]');
    > 45 |     await expect(slot).toBeVisible();
         |                        ^
      46 |     await expect(slot.getByText("Sponsored", { exact: true })).toBeVisible();
      47 |     await expectNoSeriousViolations(page);
      48 |     mkdirSync(shotDir, { recursive: true });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/ads.spec.ts:45:24

    Error Context: test-results/ads-sponsored-placements-a-aee98--Sponsored-on-the-home-slot-iphone-14/error-context.md

  51) [iphone-14] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 

    Error: expect(locator).toBeVisible() failed

    Locator: locator('form[data-hydrated="true"]')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" locator('form[data-hydrated="true"]') with timeout 5000ms
      - waiting for locator('form[data-hydrated="true"]')


      90 |     await expect(page.getByRole("heading", { level: 1, name: /local buyers/i })).toBeVisible();
      91 |     // Interact only after React has hydrated the form, or the file input has no change handler yet.
    > 92 |     await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
         |                                                              ^
      93 |
      94 |     await page.getByLabel(/Search inline/).check();
      95 |     await page.getByLabel("Ad image").setInputFiles({ name: "banner.png", mimeType: "image/png", buffer: PNG });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/ads.spec.ts:92:62

    Error Context: test-results/ads-self-serve-advertising-5dc1b-pe-Checkout-and-sees-My-ads-iphone-14/error-context.md

  52) [iphone-14] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user 

    Error: expect(locator).toBeVisible() failed

    Locator: getByLabel('Display name')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByLabel('Display name') with timeout 5000ms
      - waiting for getByLabel('Display name')


       5 |   test("signup form and account profile stay on the signed-in user", async ({ browser, page }) => {
       6 |     await page.goto("/signup");
    >  7 |     await expect(page.getByLabel("Display name")).toBeVisible();
         |                                                   ^
       8 |     await expect(page.getByLabel("Email")).toBeVisible();
       9 |     await page.getByLabel("Display name").fill("Casey Buyer");
      10 |     await page.getByLabel("Email").fill("casey@example.com");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:7:51

    Error Context: test-results/core-flows-core-marketplac-e5bc7--stay-on-the-signed-in-user-iphone-14/error-context.md

  53) [iphone-14] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft 

    Error: Test timeout of 30000ms exceeded

      29 |       await page.getByRole("button", { name: "Details", exact: true }).click();
      30 |       await expect(page.getByLabel(/^Title/)).toBeVisible({ timeout: 1_000 });
    > 31 |     }).toPass();
         |        ^
      32 |     await page.getByLabel(/^Title/).fill("Oak writing desk");
      33 |     await expect(page.getByLabel(/^Title/)).toHaveValue("Oak writing desk");
      34 |     await context.close();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:31:8

    Error Context: test-results/core-flows-core-marketplac-2fe17-isting-form-accepts-a-draft-iphone-14/error-context.md

  54) [iphone-14] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /bike|road|listing|search/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /bike|road|listing|search/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /bike|road|listing|search/i }).first()


      37 |   test("search shows marketplace results", async ({ page }) => {
      38 |     await page.goto("/search?q=bike");
    > 39 |     await expect(page.getByRole("heading", { name: /bike|road|listing|search/i }).first()).toBeVisible();
         |                                                                                            ^
      40 |   });
      41 |
      42 |   test("messages, offers, and orders stay empty for a new account", async ({ browser }) => {
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:39:92

    Error Context: test-results/core-flows-core-marketplac-62cd7-h-shows-marketplace-results-iphone-14/error-context.md

  55) [iphone-14] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /offers/i }).first()
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /offers/i }).first() with timeout 5000ms
      - waiting for getByRole('heading', { name: /offers/i }).first()


      47 |     await expect(page.getByText(/sign in to open conversations/i)).toHaveCount(0);
      48 |     await openPath(page, "/dashboard/offers");
    > 49 |     await expect(page.getByRole("heading", { name: /offers/i }).first()).toBeVisible();
         |                                                                          ^
      50 |     await openPath(page, "/dashboard/sales");
      51 |     await expect(page.getByText(/no sales yet/i)).toBeVisible();
      52 |     await openPath(page, "/dashboard/purchases");
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:49:74

    Error Context: test-results/core-flows-core-marketplac-b3660-tay-empty-for-a-new-account-iphone-14/error-context.md

  56) [iphone-14] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result 

    Test timeout of 30000ms exceeded.

    Error: locator.fill: Test ended.
    Call log:
      - waiting for getByLabel('Review')


      62 |     const page = await context.newPage();
      63 |     await page.goto("/dashboard/purchases");
    > 64 |     await page.getByLabel("Review").fill("The handoff was clear and the item matched the listing.");
         |                                     ^
      65 |     await page.getByRole("button", { name: "Submit review" }).click();
      66 |     await expect(page.getByText("Review saved for this order.")).toBeVisible();
      67 |     await page.getByText("Problem with this order?").first().click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:64:37

    Error Context: test-results/core-flows-core-marketplac-65494-ms-report-the-mocked-result-iphone-14/error-context.md

  57) [iphone-14] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: /road bike/i })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: /road bike/i }) with timeout 5000ms
      - waiting for getByRole('heading', { name: /road bike/i })


      82 |     await openPath(page, "/listings/verified-road-bike");
      83 |     expect(policy).toContain("https://js.stripe.com");
    > 84 |     await expect(page.getByRole("heading", { name: /road bike/i })).toBeVisible();
         |                                                                     ^
      85 |     const script = page.locator("script[src='https://js.stripe.com/v3/']");
      86 |     await expect(script).toHaveCount(0);
      87 |     expect(await page.locator("html").getAttribute("data-nonce")).toBeNull();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:84:69

    Error Context: test-results/core-flows-core-marketplac-82363--policy-when-checkout-opens-iphone-14/error-context.md

  58) [iphone-14] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for getByRole('button', { name: 'Buy', exact: true })


      109 |     // Wait for the page to be ready so a first-hit dev compile cannot re-render the sheet mid-click.
      110 |     await openPath(page, "/listings/verified-road-bike");
    > 111 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
          |                                                                  ^
      112 |     await page.getByRole("button", { name: "Preview test authorization" }).click();
      113 |     await expect(page.getByText("txn_test_escrow")).toBeVisible();
      114 |     await expect(page.getByText(/no charge was made/i)).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/core-flows.spec.ts:111:66

    Error Context: test-results/core-flows-core-marketplac-50ee1-mocked-Stripe-test-response-iphone-14/error-context.md

  59) [iphone-14] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for getByRole('button', { name: 'Buy', exact: true })


      35 |     await expect(page.getByRole("button", { name: "Back" })).toBeVisible();
      36 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-listing-390.png"), fullPage: false });
    > 37 |     await page.getByRole("button", { name: "Buy", exact: true }).click();
         |                                                                  ^
      38 |     await expect(page.getByRole("button", { name: "Preview test authorization" })).toBeVisible();
      39 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-checkout-390.png"), fullPage: false });
      40 |     await page.context().addCookies([{ name: "ffm-e2e-user", value: "alice", url: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001" }]);
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/mobile-layout.spec.ts:37:66

    Error Context: test-results/mobile-layout-phone-layout-6412e-kout-reachable-on-a-listing-iphone-14/error-context.md

  60) [iphone-14] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable 

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('button', { name: 'Photos', exact: true })
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('button', { name: 'Photos', exact: true }) with timeout 5000ms
      - waiting for getByRole('button', { name: 'Photos', exact: true })


      49 |     await page.context().addCookies([{ name: "ffm-e2e-user", value: "bob", url: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001" }]);
      50 |     await openPath(page, "/dashboard/listings/create");
    > 51 |     await expect(page.getByRole("button", { name: "Photos", exact: true })).toBeVisible();
         |                                                                             ^
      52 |     await screenshotPage(page, { path: screenshotFile(testInfo, "mobile-sell-390.png"), fullPage: false });
      53 |   });
      54 | });
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/mobile-layout.spec.ts:51:77

    Error Context: test-results/mobile-layout-phone-layout-2a4a5-ate-listing-steps-reachable-iphone-14/error-context.md

  61) [iphone-14] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Release funds' }).first()


       9 |     const page = await context.newPage();
      10 |     await page.goto("/dashboard/purchases");
    > 11 |     await page.getByRole("button", { name: "Release funds" }).first().click();
         |                                                                       ^
      12 |     await page.getByRole("button", { name: "Confirm release" }).click();
      13 |     await expect(page.getByText("Release submitted.")).toBeVisible();
      14 |     await context.close();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:11:71

    Error Context: test-results/money-actions-money-action-a5ce4-and-delivery-from-the-order-iphone-14/error-context.md

  62) [iphone-14] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Ship' })


      22 |     const page = await context.newPage();
      23 |     await page.goto("/dashboard/sales");
    > 24 |     await page.getByRole("button", { name: "Ship" }).click();
         |                                                      ^
      25 |     await page.getByLabel("Carrier").fill("UPS");
      26 |     await page.getByLabel("Tracking number").fill("1Z999");
      27 |     await page.getByRole("button", { name: "Confirm shipment" }).click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:24:54

    Error Context: test-results/money-actions-money-action-bd485-t-with-carrier-and-tracking-iphone-14/error-context.md

  63) [iphone-14] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 

    Error: expect(locator).toBeVisible() failed

    Locator: getByText(/Accept by /)
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByText(/Accept by /) with timeout 5000ms
      - waiting for getByText(/Accept by /)


      39 |     const page = await context.newPage();
      40 |     await page.goto("/dashboard/sales");
    > 41 |     await expect(page.getByText(/Accept by /)).toBeVisible();
         |                                                ^
      42 |     await page.getByRole("button", { name: "Mark handed over" }).click();
      43 |     await expect(page.getByText("Do not enter a tracking number")).toBeVisible();
      44 |     await page.getByRole("button", { name: "Confirm handoff" }).click();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:41:48

    Error Context: test-results/money-actions-money-action-767f4-up-handoff-without-tracking-iphone-14/error-context.md

  64) [iphone-14] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test ended.
    Call log:
      - waiting for getByRole('button', { name: 'Confirm pickup' })


      54 |     const page = await context.newPage();
      55 |     await page.goto("/dashboard/purchases");
    > 56 |     await page.getByRole("button", { name: "Confirm pickup" }).click();
         |                                                                ^
      57 |     await page.getByRole("dialog").getByRole("button", { name: "Confirm pickup" }).click();
      58 |     await expect(page.getByText("Delivery submitted.")).toBeVisible();
      59 |     await expect(page.getByText("Add dispute evidence")).toBeVisible();
        at /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web/tests/e2e/money-actions.spec.ts:56:64

    Error Context: test-results/money-actions-money-action-15124-can-submit-dispute-evidence-iphone-14/error-context.md

  65) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public / has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public-has-no-serious-axe-violations-iphone-webkit/error-context.md

  66) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /browse has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--de8cb-s-no-serious-axe-violations-iphone-webkit/error-context.md

  67) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /search has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--7dc18-s-no-serious-axe-violations-iphone-webkit/error-context.md

  68) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /login has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--c2cac-s-no-serious-axe-violations-iphone-webkit/error-context.md

  69) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /signup has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--443b8-s-no-serious-axe-violations-iphone-webkit/error-context.md

  70) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /pricing has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--50dba-s-no-serious-axe-violations-iphone-webkit/error-context.md

  71) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /safety has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--fef34-s-no-serious-axe-violations-iphone-webkit/error-context.md

  72) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /privacy has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--0136c-s-no-serious-axe-violations-iphone-webkit/error-context.md

  73) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /terms has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--76379-s-no-serious-axe-violations-iphone-webkit/error-context.md

  74) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /how-it-works has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--37516-s-no-serious-axe-violations-iphone-webkit/error-context.md

  75) [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /contact has no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-public--723fd-s-no-serious-axe-violations-iphone-webkit/error-context.md

  76) [iphone-webkit] › tests/e2e/a11y.spec.ts:76:3 › accessibility › signed-in routes have no serious axe violations 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/a11y-accessibility-signed--3775d-e-no-serious-axe-violations-iphone-webkit/error-context.md

  77) [iphone-webkit] › tests/e2e/ads.spec.ts:25:3 › sponsored placements › an empty slot renders nothing and stays axe-clean 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/ads-sponsored-placements-a-441d8-nothing-and-stays-axe-clean-iphone-webkit/error-context.md

  78) [iphone-webkit] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/ads-sponsored-placements-a-aee98--Sponsored-on-the-home-slot-iphone-webkit/error-context.md

  79) [iphone-webkit] › tests/e2e/ads.spec.ts:67:3 › self-serve advertising › signed-out visitors are asked to sign in before buying an ad 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/ads-self-serve-advertising-04a9e-sign-in-before-buying-an-ad-iphone-webkit/error-context.md

  80) [iphone-webkit] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/ads-self-serve-advertising-5dc1b-pe-Checkout-and-sees-My-ads-iphone-webkit/error-context.md

  81) [iphone-webkit] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/money-actions-money-action-a5ce4-and-delivery-from-the-order-iphone-webkit/error-context.md

  82) [iphone-webkit] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/money-actions-money-action-bd485-t-with-carrier-and-tracking-iphone-webkit/error-context.md

  83) [iphone-webkit] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/money-actions-money-action-767f4-up-handoff-without-tracking-iphone-webkit/error-context.md

  84) [iphone-webkit] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 

    Error: browserType.launch: Executable doesn't exist at /Users/rohan/Library/Caches/ms-playwright/webkit-2388/pw_run.sh
    ╔════════════════════════════════════════════════════════════╗
    ║ Looks like Playwright was just installed or updated.       ║
    ║ Please run the following command to download new browsers: ║
    ║                                                            ║
    ║     npx playwright install                                 ║
    ║                                                            ║
    ║ <3 Playwright Team                                         ║
    ╚════════════════════════════════════════════════════════════╝

    Error Context: test-results/money-actions-money-action-15124-can-submit-dispute-evidence-iphone-webkit/error-context.md

  84 failed
    [chromium] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 
    [chromium] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 
    [chromium] › tests/e2e/auth.spec.ts:5:3 › auth pages › login page renders email/password form and preserves next route 
    [chromium] › tests/e2e/auth.spec.ts:16:3 › auth pages › signup page validates the account creation form shape 
    [chromium] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user 
    [chromium] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft 
    [chromium] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results 
    [chromium] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account 
    [chromium] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result 
    [chromium] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens 
    [chromium] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response 
    [chromium] › tests/e2e/deployment.spec.ts:28:1 › does not issue anonymous storage upload tokens 
    [chromium] › tests/e2e/identity.spec.ts:4:1 › two signed-in users see only their own profile ───
    [chromium] › tests/e2e/marketplace.spec.ts:6:3 › marketplace discovery and listing surfaces › listing search renders filters and active query chips 
    [chromium] › tests/e2e/marketplace.spec.ts:16:3 › marketplace discovery and listing surfaces › listing detail exposes favorites and checkout affordances 
    [chromium] › tests/e2e/marketplace.spec.ts:25:3 › marketplace discovery and listing surfaces › unauthenticated favorites API is blocked 
    [chromium] › tests/e2e/marketplace.spec.ts:34:3 › marketplace discovery and listing surfaces › unauthenticated checkout API is blocked 
    [chromium] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing 
    [chromium] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable 
    [chromium] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 
    [chromium] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 
    [chromium] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 
    [chromium] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 
    [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated listing creation access to login 
    [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated chat access to login 
    [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated offers access to login 
    [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated checkout and payments access to login 
    [chromium] › tests/e2e/protected-flows.spec.ts:13:5 › protected flows › redirects unauthenticated admin permissions access to login 
    [chromium] › tests/e2e/protected-flows.spec.ts:23:3 › protected flows › admin route keeps requested destination in the login next parameter 
    [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /browse renders ───────────────
    [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /search renders ───────────────
    [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /login renders ────────────────
    [chromium] › tests/e2e/smoke.spec.ts:17:5 › public route smoke › /signup renders ───────────────
    [chromium] › tests/e2e/smoke.spec.ts:24:3 › public route smoke › protected dashboard sends visitors to login 
    [pixel-7] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 
    [pixel-7] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 
    [pixel-7] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user 
    [pixel-7] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft 
    [pixel-7] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results 
    [pixel-7] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account 
    [pixel-7] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result 
    [pixel-7] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens 
    [pixel-7] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response 
    [pixel-7] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing 
    [pixel-7] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable 
    [pixel-7] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 
    [pixel-7] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 
    [pixel-7] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 
    [pixel-7] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 
    [iphone-14] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 
    [iphone-14] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 
    [iphone-14] › tests/e2e/core-flows.spec.ts:5:3 › core marketplace flows › signup form and account profile stay on the signed-in user 
    [iphone-14] › tests/e2e/core-flows.spec.ts:22:3 › core marketplace flows › create listing form accepts a draft 
    [iphone-14] › tests/e2e/core-flows.spec.ts:37:3 › core marketplace flows › search shows marketplace results 
    [iphone-14] › tests/e2e/core-flows.spec.ts:42:3 › core marketplace flows › messages, offers, and orders stay empty for a new account 
    [iphone-14] › tests/e2e/core-flows.spec.ts:57:3 › core marketplace flows › review and dispute forms report the mocked result 
    [iphone-14] › tests/e2e/core-flows.spec.ts:74:3 › core marketplace flows › stripe.js loads under the content security policy when checkout opens 
    [iphone-14] › tests/e2e/core-flows.spec.ts:97:3 › core marketplace flows › sample listing checkout preview uses the mocked Stripe test response 
    [iphone-14] › tests/e2e/mobile-layout.spec.ts:28:3 › phone layout › keeps checkout reachable on a listing 
    [iphone-14] › tests/e2e/mobile-layout.spec.ts:47:3 › phone layout › keeps the create listing steps reachable 
    [iphone-14] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 
    [iphone-14] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 
    [iphone-14] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 
    [iphone-14] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public / has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /browse has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /search has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /login has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /signup has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /pricing has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /safety has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /privacy has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /terms has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /how-it-works has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:70:5 › accessibility › public /contact has no serious axe violations 
    [iphone-webkit] › tests/e2e/a11y.spec.ts:76:3 › accessibility › signed-in routes have no serious axe violations 
    [iphone-webkit] › tests/e2e/ads.spec.ts:25:3 › sponsored placements › an empty slot renders nothing and stays axe-clean 
    [iphone-webkit] › tests/e2e/ads.spec.ts:37:3 › sponsored placements › an active campaign shows Sponsored on the home slot 
    [iphone-webkit] › tests/e2e/ads.spec.ts:67:3 › self-serve advertising › signed-out visitors are asked to sign in before buying an ad 
    [iphone-webkit] › tests/e2e/ads.spec.ts:73:3 › self-serve advertising › an advertiser fills the form, pays through stubbed Stripe Checkout, and sees My ads 
    [iphone-webkit] › tests/e2e/money-actions.spec.ts:4:3 › money actions › buyer can confirm release and delivery from the order 
    [iphone-webkit] › tests/e2e/money-actions.spec.ts:17:3 › money actions › seller confirms shipment with carrier and tracking 
    [iphone-webkit] › tests/e2e/money-actions.spec.ts:35:3 › money actions › seller confirms a local pickup handoff without tracking 
    [iphone-webkit] › tests/e2e/money-actions.spec.ts:49:3 › money actions › buyer confirms pickup and can submit dispute evidence 
  2 skipped
  84 passed (8.2m)
npm error Lifecycle script `test:e2e` failed with error:
npm error code 1
npm error path /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web
npm error workspace @ffm/web@0.1.0
npm error location /Users/rohan/Desktop/Friction-Free-Marketplace-main/apps/web
npm error command failed
npm error command sh -c playwright test

[Captured command exit code: 1]
