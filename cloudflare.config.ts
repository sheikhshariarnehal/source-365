import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const OFFICIAL_ACCOUNT_ID = "38af96a65fd2a5fec67859aefa712dac";
const isOfficialAccount = process.env.CLOUDFLARE_ACCOUNT_ID === OFFICIAL_ACCOUNT_ID;
const KV_NAMESPACE_ID =
  process.env.VINEXT_KV_CACHE_ID ??
  (isOfficialAccount
    ? "9cf42fb8c98646ca94dd131715f96821"
    : "f5243fc462814d938f7ad9c33f117817");

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "source-365",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-12",
    ...(isOfficialAccount ? { domains: ["source365.com.bd", "www.source365.com.bd"] } : {}),
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv({ id: KV_NAMESPACE_ID }),
      IMAGES: bindings.images(),
    },
  }),
});
