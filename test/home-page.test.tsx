// The home page sells tone to beauty brands. The server draws it whole (the demo
// in its final step), and that markup is what a crawler, a person without script
// and a person who asked for less motion get.
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "../src/app/page";

const html = renderToStaticMarkup(<Home />);
const text = html.replace(/<[^>]+>/g, " ");

describe("home B2B", () => {
  it("has one h1 and every section, with the anchors the nav links to", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    for (const id of ["como-funciona", "painel", "medicao", "piloto", "perguntas", "demo"]) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("asks for a demo with the pilot form", () => {
    expect(text).toContain("Agende uma demo");
    expect(html).toContain('name="store"');
    expect(text).toContain("Agendar demo");
  });

  it("shows the demo's final step: the anchor, the shade with the why, and the cart", () => {
    for (const fact of ["Descubra seu tom", "Brisa Matte 220", "Seu tom nesta base", "Confiança alta", "25N no carrinho"]) {
      expect(text).toContain(fact);
    }
  });

  it("explains measurement against a control group, pricing by tier and the 30-day pilot", () => {
    for (const fact of ["grupo de controle", "intervalo de confiança", "faixa", "Piloto de 30 dias"]) {
      expect(text).toContain(fact);
    }
  });

  it("cites its numbers with the source and says they are not Brazilian", () => {
    expect(text).toContain("WUNDER2");
    expect(text).toContain("fora do Brasil");
  });

  it("paints no color by hand: shades are named, never swatched", () => {
    expect(html).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(html).not.toMatch(/rgb\(|hsl\(|oklch\(/i);
  });

  it("leaves the consumer-era copy behind", () => {
    for (const old of ["Compre sem dúvida", "Me ajuda a escolher", "relatório de dúvidas", "Para você"]) {
      expect(text).not.toContain(old);
    }
  });
});
