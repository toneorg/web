// The smaller scroll moments of the public pages. The server draws their final
// state: that is what a person without script, or with reduced motion, sees.
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { QuestionReport } from "../src/landing/QuestionReport";

describe("movimentos menores com a rolagem", () => {


  it("the store report lists every question it is given, with its bar", () => {
    const questions = [
      { q: "Fico entre M e G, qual escolho?", n: 54, gap: "9 produtos sem tabela de medidas" },
      { q: "Tem fragrância?", n: 27, gap: "A informação falta" },
    ];
    const html = renderToStaticMarkup(<QuestionReport questions={questions} />);
    expect(html).toContain("Fico entre M e G, qual escolho?");
    expect(html).toContain("27 pessoas");
    expect(html).toContain("width:50%");
  });

});
