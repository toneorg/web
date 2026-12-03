import { DemoRequest, Hero, HowItWorks, Measurement, PanelSection, Pricing, Problem, Questions, Setup, SiteFooter, SiteHeader } from "@/landing/home/sections";

/*
  type: software (site-kind software), the B2B page that sells tone to makeup brands with a store of their own.
  deal: hero collage, nav-cards (re-dealt nav-split: no photographs for its cards), close close-word, footer
        footer-columns, rhythm space, buttons arrow, mark wordmark (the client's own logo instead), palette the
        client's own (start.mjs brand: tone's paper, ink and coral), type host (Host Grotesk + JetBrains Mono),
        lit ground sand, no effect.
  moments: pinned-chapters in #como-funciona (the three steps of the Widget, one frame), liquid-type on the
        statement in #problema.
  The copy is docs/copy/landing.md; change it there first. Product rules: no photo, selfie or camera; no
  skin-tone scale or swatch anywhere (a shade is a name, never painted); no invented client, logo, testimonial
  or result; a foreign number says it is foreign. The stores and lines in the drawings are invented (LUME,
  Base Segunda Pele, Brisa Matte) and the footer says so. The sections live in src/landing/home.
*/
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <HowItWorks />
        <PanelSection />
        <Problem />
        <Measurement />
        <Pricing />
        <Setup />
        <Questions />
        <DemoRequest />
      </main>
      <SiteFooter />
    </>
  );
}
