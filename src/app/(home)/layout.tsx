import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { KitScripts } from "@/landing/KitScripts";
import { SITE_URL } from "@/lib/site";

/*
  The home page has a root layout of its own: it is built on the tasteskill kit (design-taste-frontend),
  copied unchanged into public/assets and loaded as plain files, with the page's palette and the CSS of its
  product drawings in public/landing.css. The other pages keep the design in src/design ((site)/layout.tsx).
  Moving between the two layouts is a full page load, so the kit's scripts start fresh on every visit.
*/

const TITLE = "tone: recomendação de produto na página da sua loja, a começar pelo tom de base";
const DESCRIPTION =
  "A cliente conta o que já usa e do que gosta, e a tone indica o produto certo na página do produto, com o porquê. Hoje, o tom de base, medido contra um grupo de controle.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL ?? "http://localhost:3000"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "tone",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/share.jpg", width: 1440, height: 900, alt: "A página principal da tone" }],
  },
  twitter: { card: "summary_large_image" },
  // The kit's checks read the kind of page from these (SKILL.md section 1).
  other: { "site-kind": "software", "page-type": "software" },
};

// The page ground, --p-bg in public/landing.css.
export const viewport: Viewport = { themeColor: "#f6f5f3" };

// Set before the first paint: the hero's words wait for motion.js (the 700ms mark shows them anyway), and the
// moments know the page has script (the 2.5s mark shows their finished state if a module fails).
const BEFORE_PAINT =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/window/fragment.css",
  "/assets/ui/checklist/fragment.css",
  "/assets/diagrams/diagram.css",
  "/landing.css",
];

const MOMENTS = ["/assets/moments/moments.js", "/assets/moments/lib.js", "/assets/moments/pinned-chapters/moment.js", "/assets/moments/liquid-type/moment.js"];

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-type="software"
      data-radius="soft"
      data-ground="sand"
      data-buttons="arrow"
      data-motion=""
      // The script above adds classes to <html> before React takes over.
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap"
        />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
        {MOMENTS.map((href) => (
          <link key={href} rel="modulepreload" href={href} />
        ))}
      </head>
      <body>
        {children}
        <KitScripts />
        {/* Page views only, without cookies. Collects nothing until enabled in the Vercel project. */}
        {/* Vercel serves their scripts; anywhere else (next start, the checks) they would 404 */}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
