import { afterEach, describe, expect, it, vi } from "vitest";
import { androidAssociation, appleAssociation, mobileFallback } from "@/lib/mobile-links";

describe("links do app", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("associa o APK assinado do EAS e permite configurar o certificado da loja", () => {
    vi.stubEnv("TONE_ANDROID_SHA256", undefined);
    expect(androidAssociation()[0].target).toEqual({
      namespace: "android_app",
      package_name: "app.heytone",
      sha256_cert_fingerprints: ["8E:4E:72:41:11:2A:C8:7F:3A:54:72:C8:8C:67:05:29:11:B0:19:A5:C9:43:CB:7B:15:79:AC:14:BB:0E:7F:77"],
    });
    const certificate = Array(32).fill("CD").join(":");
    vi.stubEnv("TONE_ANDROID_SHA256", certificate);
    expect(androidAssociation()[0].target.sha256_cert_fingerprints).toEqual([certificate]);
    vi.stubEnv("TONE_ANDROID_SHA256", "");
    expect(androidAssociation()).toEqual([]);
  });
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
