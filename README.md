# tone: site (heytone.app)

Next.js 16 + Tailwind 4, in Portuguese. Since 02/12/2026 tone is the "Sizebay para base" and this site sells it to beauty brands: the home page explains it and takes demo requests. The home page is built on the tasteskill kit (paper, ink and coral); `/demo` and `/privacidade` keep the design system in `src/design`. What tone is and the words to use: [`CONTEXT.md`](CONTEXT.md) (the product glossary lives in `toneorg/tone`). The copy of the home page: [`docs/copy/landing.md`](docs/copy/landing.md).

| Route | What it is |
|---|---|
| `/` | The home page for brands: the problem, how it works (anchor or word quiz → shade → cart), what the store sees, measurement with a control group, pricing by tier and the 30-day pilot, FAQ, the demo request |
| `/demo` | An invented beauty store ("Olmé") running tone's real production loader and Widget against the `demo` store, with a simulated Shopify cart (`/demo/cart.js`, `/demo/cart/add.js`, `/demo/cart/update.js`) and a side panel showing what tone wrote to the cart (`src/demo`, toneorg/tone#34). Works only on heytone.app and www.heytone.app: the API accepts the store's domains only |
| `/privacidade` | Plain-language data note for the product the Widget links to (store as controller, tone as processor, the Perfil for 180 days, the control group, deletion) |
| `/lojas/simulacao` | Redirects to `/demo` |
| `/lojas`, `/marcas`, `/conversas`, `/paineis`, `/app/*`, `/silenciar` | Redirect to `/` (`next.config.ts`) |

What is measured and how to read it: [`docs/analytics.md`](docs/analytics.md).

## Public pages

Two root layouts, as route groups: `src/app/(home)` is the home page, `src/app/(site)` holds `/demo` and `/privacidade` with Tailwind and `src/design`. Going from one to the other is a full page load.

- The home page (`src/app/(home)`) is drawn with the tasteskill kit, copied unchanged into `public/assets` (`system.css`/`system.js`, `motion`, `layout`, `ui`, `moments`, `diagrams`, `icons`) and loaded as plain files. Never edit those files: the page's own colours, the drawings of the store, the Widget and the panel, and the recipes' page CSS live in `public/landing.css`. The kit's scripts load after hydration, one after the other (`src/landing/KitScripts.tsx`), so React never sees the DOM they change.
- The server renders every step of every drawing; without script or with reduced motion the page is simply complete. The hero enters once on load, "Como funciona" holds its three steps while it scrolls (pinned-chapters) and the statement "Base é difícil de comprar online" is set in moving type (liquid-type). Nothing else moves on scroll.
- No skin-tone scale, swatch of skin or face anywhere: a shade is shown by its name. Stores, lines and brands in the drawings (LUME, Brisa, Aurora, Sol) are invented, and the footer says so.
- The demo request is the kit's form, posted by `system.js` as form data to `/api/piloto` (`src/lib/leads.ts` reads JSON or form data), which validates and forwards each entry from the server to `LEADS_WEBHOOK_URL`. This site keeps no copy. Without the variable it answers 503 and the form shows the contact e-mail.
- Analytics: page views, `pilot_requested` (platform and traffic band only), `pilot_failed`, read from the form's status line (`KitScripts.tsx`). Never the e-mail or the name. Vercel Analytics and Speed Insights load only on Vercel.
- Basic SEO: the home page's metadata and share image (`src/app/(home)/layout.tsx`, `public/share.jpg`), the other pages' (`src/app/(site)/layout.tsx`, `opengraph-image.tsx`), `robots.ts` and `sitemap.ts` (they need `NEXT_PUBLIC_SITE_URL` or the Vercel production URL).

## Run

```bash
npm install
cp .env.example .env.local   # optional in dev
npm run dev                  # http://localhost:3000
npx tsc --noEmit             # types
npm test                     # vitest: the home page, the privacy note and the leads route
```

## Deploy

Vercel works out of the box. Set `TONE_API_URL` (production: `https://tone-server.fly.dev`), `LEADS_WEBHOOK_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` (see `.env.example` and `docs/analytics.md`).

## Before publishing, check

- The footer says "Feita em São Paulo, 2026."
- The privacy note has not been reviewed by a lawyer: the sections marked "Em revisão" wait for toneorg/tone#35 and #36. It follows `docs/spec/mvp.md` and `docs/arquitetura.md` in `toneorg/tone`, and names PostHog and the session replay of this site; keep it in step with both and with `instrumentation-client.ts`.

## Links do app mobile

`/app/convite/<código>` e `/app/redefinir/<token>` abrem o app quando associado;
no navegador voltam ao fluxo de entrada em `/conversas`. As respostas de fallback
não são armazenadas em cache e não enviam o endereço como referrer.

Os arquivos JSON em `/.well-known/apple-app-site-association` e
`/.well-known/assetlinks.json` usam `TONE_IOS_APP_ID` e `TONE_ANDROID_SHA256`
(veja `.env.example`). Android já usa como padrão o certificado público real do
keystore EAS de `@toneorg/tone`, para os APKs de distribuição direta. Ao usar Play
App Signing, configure `TONE_ANDROID_SHA256` com os certificados que assinam os
apps instalados (inclua o do EAS se os APKs diretos também precisarem abrir links).
O valor vazio desativa a associação Android. iOS continua sem associação até
configurar o App ID real após o cadastro Apple. Não use identificadores provisórios.
