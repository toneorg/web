import type { NextConfig } from "next";
import { posthogRewrites } from "./posthog-proxy";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // PostHog's API paths end in a slash (/e/, /flags/); a redirect would break them behind the proxy.
  skipTrailingSlashRedirect: true,
  // Old /marcas links and QR codes land on the page for stores. Since 02/12/2026 tone is only for stores: the chat
  // (/conversas, /paineis), the app links (/app/...) and the e-mail links (/silenciar) go to the home page.
  async redirects() {
    return [
      { source: "/marcas", destination: "/", permanent: false },
      { source: "/conversas/:path*", destination: "/", permanent: false },
      { source: "/paineis/:path*", destination: "/", permanent: false },
      { source: "/app/:path*", destination: "/", permanent: false },
      { source: "/silenciar", destination: "/", permanent: false },
    ];
  },
  async rewrites() {
    return posthogRewrites(process.env.NEXT_PUBLIC_POSTHOG_HOST);
  },
};

export default nextConfig;
