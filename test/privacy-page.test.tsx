// The privacy note describes the B2B product the Widget links to: what is kept in a
// store, for how long, the control group, deletion, and what still waits for the lawyer.
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Privacy from "../src/app/privacidade/page";

const html = renderToStaticMarkup(<Privacy />);
const text = html.replace(/<[^>]+>/g, " ");

describe("página de privacidade", () => {
  it("names what is kept, for how long, and the roles", () => {
    for (const fact of ["Perfil", "180 dias", "grupo de controle", "controladora", "operadora", "art. 18", "ANPD"]) {
      expect(text).toContain(fact);
    }
  });

  it("says what tone never keeps", () => {
    for (const fact of ["selfie", "câmera", "rótulo", "outra"]) expect(text).toContain(fact);
  });

  it("points to the controls inside the Widget", () => {
    for (const control of ["Apagar meus dados", "Refazer"]) expect(text).toContain(control);
  });

  it("marks what still depends on the legal review", () => {
    expect(text).toContain("Em revisão jurídica");
    expect((text.match(/Em revisão/g) ?? []).length).toBeGreaterThanOrEqual(3);
  });

  it("leaves the consumer app behind", () => {
    for (const old of ["Gmail", "OpenRouter", "Resend", "lista de espera", "Apagar minha conta", "Seu perfil"]) {
      expect(text).not.toContain(old);
    }
  });

  it("has one heading per section, in order", () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect((html.match(/<h2/g) ?? []).length).toBeGreaterThanOrEqual(8);
  });
});
