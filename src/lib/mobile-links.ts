/** Store credentials are supplied after enrollment; never publish invented app identities. */
export function appleAssociation(appId = process.env.TONE_IOS_APP_ID) {
  const valid = appId && /^[A-Z0-9]{10}\.app\.heytone$/.test(appId);
  return { applinks: { apps: [], details: valid ? [{ appID: appId, paths: ["/app/convite/*", "/app/redefinir/*"] }] : [] } };
}

// Public certificate of the @toneorg/tone EAS keystore, verified with `eas credentials`.
// Play App Signing may use another certificate; the environment can supply both.
const EAS_ANDROID_CERT_SHA256 = "8E:4E:72:41:11:2A:C8:7F:3A:54:72:C8:8C:67:05:29:11:B0:19:A5:C9:43:CB:7B:15:79:AC:14:BB:0E:7F:77";

export function androidAssociation(fingerprints = process.env.TONE_ANDROID_SHA256 ?? EAS_ANDROID_CERT_SHA256) {
  const values = (fingerprints ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  if (!values.length || values.some((value) => !/^(?:[A-Fa-f0-9]{2}:){31}[A-Fa-f0-9]{2}$/.test(value))) return [];
  return [{ relation: ["delegate_permission/common.handle_all_urls"], target: {
    namespace: "android_app", package_name: "app.heytone", sha256_cert_fingerprints: values,
  } }];
}

/** The fallback stays on this site and never caches or forwards tokens to another origin. */
export function mobileFallback(kind: string, token: string): Response {
  if (!["convite", "redefinir"].includes(kind) || !token || token.length > 512 || /[\s\x00-\x1f]/.test(token)) {
    return new Response("Link inválido", { status: 404 });
  }
  return new Response(null, { status: 302, headers: {
    Location: `/conversas?${new URLSearchParams({ [kind]: token })}`,
    "Cache-Control": "no-store", "Referrer-Policy": "no-referrer",
  } });
}
