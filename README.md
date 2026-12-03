# tone: site (heytone.app)

Next.js 16 + Tailwind 4, in Portuguese. Since 02/12/2026 tone is the "Sizebay para base" and this site sells it to beauty brands: the home page explains it and takes demo requests. Everything is black and white, the neutral bench of the design system. What tone is and the words to use: [`CONTEXT.md`](CONTEXT.md) (the product glossary lives in `toneorg/tone`). The copy of the home page: [`docs/copy/landing.md`](docs/copy/landing.md).

| Route | What it is |
|---|---|
| `/` | The home page for brands: the problem, how it works (anchor or word quiz → shade → cart), what the store sees, measurement with a control group, pricing by tier and the 30-day pilot, FAQ, the demo request |
| `/demo` | An invented beauty store ("Olmé") running tone's real production loader and Widget against the `demo` store, with a simulated Shopify cart (`/demo/cart.js`, `/demo/cart/add.js`, `/demo/cart/update.js`) and a side panel showing what tone wrote to the cart (`src/demo`, toneorg/tone#34). Works only on heytone.app and www.heytone.app: the API accepts the store's domains only |
| `/privacidade` | Plain-language data note for the product the Widget links to (store as controller, tone as processor, the Perfil for 180 days, the control group, deletion) |
| `/lojas/simulacao` | Redirects to `/demo` |
| `/lojas`, `/marcas`, `/conversas`, `/paineis`, `/app/*`, `/silenciar` | Redirect to `/` (`next.config.ts`) |

What is measured and how to read it: [`docs/analytics.md`](docs/analytics.md).

## Public pages (`src/landing`)

- The opening demo (`ShadeDemo`) plays the product's steps when it scrolls into view and stops off screen; the server renders the last step, so without script or with reduced motion it is simply complete. The opening enters once on load (`rise`); nothing else fades in or moves on scroll. Each step of "Como funciona" shows the piece of the Widget it happens in (`HowSteps`), and the panel drawing sits in its own window (`StorePanel`).
- No skin-tone scale, swatch of skin or face anywhere: a shade is shown by its name. Stores, lines and brands in the examples are invented, and the panel drawing says it has no real data.
- The demo request posts to `/api/piloto` (`src/lib/leads.ts`), which validates and forwards each entry from the server to `LEADS_WEBHOOK_URL`. This site keeps no copy. Without the variable it answers 503 and the form shows the contact e-mail.
- Analytics: page views, `pilot_requested` (platform and traffic band only), `pilot_failed`. Never the e-mail or the name.
- Basic SEO: root metadata and the link preview (`src/app/layout.tsx`, `opengraph-image.tsx`), `robots.ts` and `sitemap.ts` (they need `NEXT_PUBLIC_SITE_URL` or the Vercel production URL).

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
