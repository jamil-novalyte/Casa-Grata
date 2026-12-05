// Only these public values may reach the browser. Never serialize process.env.
import { STOREFRONT_API_VERSION } from "../../shared/const";

export { STOREFRONT_API_VERSION };

export function publicPlatformConfig(env: NodeJS.ProcessEnv = process.env) {
  const rawDomain = env.SHOPIFY_STORE_DOMAIN || env.VITE_SHOPIFY_STORE_DOMAIN || "curated-home-ysimq51x.myshopify.com";
  const rawToken = env.SHOPIFY_STOREFRONT_PUBLIC_TOKEN || env.VITE_SHOPIFY_STOREFRONT_PUBLIC_TOKEN || "";
  return {
    projectId: env.MANUS_PROJECT_ID ?? "",
    oauthPortalUrl: env.MANUS_OAUTH_PORTAL_URL ?? "",
    apiUrl: env.MANUS_API_URL ?? "",
    apiBrowserKey: env.MANUS_API_BROWSER_KEY ?? "",
    shopifyStoreDomain: rawDomain.replace(/^https?:\/\//, "").replace(/\/$/, ""),
    shopifyStorefrontToken: rawToken.trim(),
    shopifyApiVersion: STOREFRONT_API_VERSION,
  };
}

export function publicPlatformScript(env: NodeJS.ProcessEnv = process.env): string {
  const json = JSON.stringify(publicPlatformConfig(env)).replaceAll("<", "\\u003c");
  return `window.__MANUS_CONFIG__=${json};`;
}
