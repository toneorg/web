import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Copies of toneorg/server (npm run sync:shared), linted there with Biome. Never edited here.
    "src/tone/**",
    // The tasteskill kit, copied unchanged into public/assets for the home page. Never edited here.
    "public/assets/**",
  ]),
]);

export default eslintConfig;
