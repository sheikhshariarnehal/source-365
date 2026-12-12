import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "source-365",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-12",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv({ id: "f5243fc462814d938f7ad9c33f117817" }),
      IMAGES: bindings.images(),
    },
  }),
});
