# Roadbook — Travel Agency ERP (web + PWA)

Next.js 16 (App Router) · TypeScript · CSS Modules · installable PWA.

This first slice contains the authentication screens from the UI design canvas:

| Route       | Screen                                                                 |
| ----------- | ---------------------------------------------------------------------- |
| `/`         | 3-second brand preloader (also the PWA start page), then `/sign-in`   |
| `/sign-in`  | Workspace + email + password sign-in                                   |
| `/sign-up`  | Agency registration: owner account → agency details → verify email → pending review |
| `/loader`   | Animated "Getting your workspace ready" screen shown after sign-in     |
| `/offline`  | Fallback served by the service worker when the network is down        |

Every screen is responsive: split layout on desktop (≥ 1024 px), single column with
larger touch targets on phones.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000 (service worker disabled in dev)
```

Production build (needed to test the PWA / service worker):

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    (auth)/sign-in/      page + SignInForm (client)
    (auth)/sign-up/      page + SignUpFlow (4-step client flow), steps config
    loader/              workspace loader screen
    offline/             offline fallback page
    icons/*.png/         generated PWA icons (route handlers, ImageResponse)
    icon.tsx, apple-icon.tsx, manifest.ts
    layout.tsx, globals.css (design tokens)
  components/
    brand/               Logo, BrandPanel, VanIllustration
    ui/                  Button, Field (Text/Password/Select/OTP), Icon
    pwa/                 ServiceWorkerRegister
  lib/
    auth.ts              typed API layer (currently mocked — see below)
    validation.ts        form validators (email, Indian mobile, PIN, GSTIN, workspace)
public/
  sw.js                  service worker (app-shell cache + offline fallback)
```

## Connecting the Spring Boot backend

`src/lib/auth.ts` holds every call the screens make (`signIn`, `checkWorkspace`,
`registerAgency`, `verifyEmail`, `resendVerification`). They are mocked with short
delays so the flows can be clicked through. Replace each body with a `fetch` to the
matching endpoint (marked with `TODO`); the request/response types already follow the
HLD (agency fields §5.3, lifecycle states §5.4).

Mock behaviour while testing:

- Sign-in fails with any password shorter than 8 characters.
- Workspaces `odishatravels`, `demo`, `admin`, `www`, `app` are reported as taken.
- Verification code `000000` is rejected; any other 6 digits pass.

## PWA

- Manifest: `src/app/manifest.ts` → `/manifest.webmanifest` (standalone, theme `#141517`).
- Icons are generated at build time from the Roadbook mark: 192, 512 and a maskable 512,
  plus favicon and Apple touch icon.
- `public/sw.js` precaches the auth screens and the offline page, serves pages
  network-first with an offline fallback, and caches fingerprinted `/_next/static` assets.
  Bump `VERSION` in `sw.js` when you change what it caches.
- The worker only registers in production builds. Installing requires HTTPS (localhost is fine).

To check installability: `npm run build && npm run start`, open Chrome →
DevTools → Application → Manifest / Service workers.
