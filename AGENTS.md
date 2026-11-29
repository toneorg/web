<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Design system

O design mora neste repo; mude aqui. The interface follows the tone design system, kept as a local copy in `src/design/` (it is no longer a package).

- Before creating or changing any interface, read `src/design/DESIGN.md`, then the sheet of the component you are touching in `src/design/components/`. Both are in Portuguese.
- Color, type, radius, shadow and easing come from `src/design/`: Tailwind classes from `src/design/theme.css` (imported in `src/app/globals.css`), or `import { color } from "@/design"` where a class cannot reach (metadata, generated images). Do not write a color by hand.
- A literal color is allowed only where it is data (a product's color from the catalog). tone does not use skin tone to understand the person: no screen, scale or swatch of it.
- If a token or a component is missing, change it in `src/design/` (and in `DESIGN.md` or the component sheet) in the same PR. There is no package to release or bump.

## Where this page still differs from the reference

Checked on 2026-11-15 against v0.1.0. When you touch one of these, bring it to the reference and delete the line.

- The app (`src/conversas`) still uses `ink` for its main action and its "yes" marks. Since v0.4.0 the reference is coral there too (DESIGN.md, "Coral na ação"): the one main action per screen is the `accent` button with `shadow-glow`, tone's "yes" marks and what changed in her favor are coral, the answering card gets the coral ring, and what weighs against stays neutral. Bring each screen there when you touch it.
- The landing pages (`src/landing`, `src/app/page.tsx`, `src/app/lojas`) still write display text sizes as arbitrary values (`text-[1.5rem]`, `text-[1.0625rem]`). Use the type tokens when you touch them. The app (`src/conversas`) has none left.
