import { defineConfig } from "tsdown"

export default defineConfig({
  entry: [
    "./src/index.ts",
    "./src/auth.ts",
    "./src/middleware.ts",
    "./src/pages/**/*",
    "./src/components/handle-field-element.mts",
  ],
  copy: [{ from: "src/components/*.astro", to: "dist/components" }],
  deps: { neverBundle: ["at-astro:config"] },
  dts: { generator: "tsgo", tsgo: { runExternalCode: true } },
})
