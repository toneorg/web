import { describe, expect, it } from "vitest";
import { androidAssociation, appleAssociation, mobileFallback } from "@/lib/mobile-links";

describe("links do app", () => {
  it("só associa identidades reais configuradas", () => {
    expect(appleAssociation("").applinks.details).toEqual([]);
    expect(appleAssociation("PLACEHOLDER.app.heytone").applinks.details).toEqual([]);
    expect(appleAssociation("ABCDE12345.app.heytone").applinks.details[0].paths).toContain("/app/redefinir/*");
    expect(androidAssociation("")).toEqual([]);
    expect(androidAssociation("bad")).toEqual([]);
    const fingerprint = Array(32).fill("AB").join(":");
    expect(androidAssociation(fingerprint)[0].target.sha256_cert_fingerprints).toEqual([fingerprint]);
    expect(androidAssociation(`${fingerprint},bad`)).toEqual([]);
  });
  it("volta para o fluxo web com o token codificado, sem cache", () => {
    const response = mobileFallback("redefinir", "abc&next=https://evil.test");
    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("/conversas?redefinir=abc%26next%3Dhttps%3A%2F%2Fevil.test");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    expect(mobileFallback("convite", "CODE").headers.get("location")).toBe("/conversas?convite=CODE");
    expect(mobileFallback("other", "CODE").status).toBe(404);
    expect(mobileFallback("convite", "").status).toBe(404);
  });
});
