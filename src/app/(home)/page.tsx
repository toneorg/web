import { DemoRequest, Examples, Gains, Hero, HowItWorks, ProductParts, Measurement, PanelSection, Pricing, Problem, Questions, Setup, SiteFooter, SiteHeader } from "@/landing/home/sections";

/*
  type: software (site-kind software), the B2B page that sells tone to stores with a site of their own.
  Since 05/12/2026 the page sells tone as product recommendation on the product page and answers a store owner's
  questions in order: the shopper's flow played in the hero, the doubt (#problema, without and with tone), the three
  parts on the product page (#produto), the store's three steps (#como-funciona), one screen for each decision in
  tabs (#exemplos: base sold today, perfume and a charger as the next categories, and they say so), the gains
  (#ganhos), then the panel, the measurement, the price and the demo.
  deal: hero collage, nav-cards (re-dealt nav-split: no photographs for its cards), close close-word, footer
        footer-columns, rhythm space, buttons arrow, mark wordmark (the client's own logo instead), palette the
        client's own (start.mjs brand: tone's paper, ink and coral), type host (Host Grotesk + JetBrains Mono),
        lit ground sand, no effect.
  moments: liquid-type on the statement in #problema, pinned-chapters in #como-funciona (the store's three
        steps, one frame). The hero plays the shopper's flow as its one timed loop, with a pause button.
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
        <Problem />
        <ProductParts />
        <HowItWorks />
        <Examples />
        <Gains />
        <PanelSection />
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
