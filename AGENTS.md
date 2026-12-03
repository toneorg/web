<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Design system

The home page (`src/app/(home)`, `public/landing.css`) is the exception: it is built on the tasteskill kit in `public/assets`, copied unchanged (never edit it), with tone's paper, ink and coral in the `:root` block of `public/landing.css`. Everything below is for the other pages (`src/app/(site)`).

O design mora neste repo; mude aqui. The interface follows the tone design system, kept as a local copy in `src/design/` (it is no longer a package).

- Before creating or changing any interface, read `src/design/DESIGN.md`, then the sheet of the component you are touching in `src/design/components/`. Both are in Portuguese.
- Color, type, radius, shadow and easing come from `src/design/`: Tailwind classes from `src/design/theme.css` (imported in `src/app/globals.css`), or `import { color } from "@/design"` where a class cannot reach (metadata, generated images). Do not write a color by hand.
- A literal color is allowed only where it is data (a product's color from the catalog). tone does not use skin tone to understand the person: no screen, scale or swatch of it.
- If a token or a component is missing, change it in `src/design/` (and in `DESIGN.md` or the component sheet) in the same PR. There is no package to release or bump.

## Where this page still differs from the reference

Checked on 2026-11-15 against v0.1.0. When you touch one of these, bring it to the reference and delete the line.

Nothing at the moment.
