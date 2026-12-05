import fs from "node:fs";
import path from "node:path";

function loadEnvFiles() {
  const result = {};
  for (const file of [".env", ".env.local"]) {
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      result[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
    }
  }
  return { ...result, ...process.env };
}

const env = loadEnvFiles();
const targetDomain = (env.NEW_SHOPIFY_STORE_DOMAIN || env.VITE_SHOPIFY_STORE_DOMAIN || env.SHOPIFY_STORE_DOMAIN || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
const targetToken = (env.NEW_SHOPIFY_STOREFRONT_PUBLIC_TOKEN || env.VITE_SHOPIFY_STOREFRONT_PUBLIC_TOKEN || env.SHOPIFY_STOREFRONT_PUBLIC_TOKEN || "").trim();
const apiVersion = "2026-10";

if (!targetDomain || !targetToken) {
  console.error("Missing target store domain or public Storefront token in .env.local / environment.");
  console.error("Set NEW_SHOPIFY_STORE_DOMAIN (or SHOPIFY_STORE_DOMAIN) and NEW_SHOPIFY_STOREFRONT_PUBLIC_TOKEN (or SHOPIFY_STOREFRONT_PUBLIC_TOKEN) locally.");
  process.exit(1);
}

const backupPath = path.resolve("migration/old-store-inventory.json");
if (!fs.existsSync(backupPath)) {
  console.error(`Missing backup file at ${backupPath}`);
  process.exit(1);
}
const backup = JSON.parse(fs.readFileSync(backupPath, "utf8"));

async function gql(query, variables = {}) {
  const res = await fetch(`https://${targetDomain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": targetToken,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${targetDomain}`);
  const body = await res.json();
  if (body.errors?.length) throw new Error(body.errors.map((e) => e.message).join("; "));
  return body.data;
}

const catalogQuery = `
  query VerifyCatalog($cursor: String, $includeMeta: Boolean!) {
    shop @include(if: $includeMeta) { name primaryDomain { url host } }
    collections(first: 50) @include(if: $includeMeta) {
      nodes { id handle title products(first: 100) { nodes { handle } } }
    }
    products(first: 250, after: $cursor) {
      pageInfo { hasNextPage endCursor }
      nodes {
        id handle title vendor productType availableForSale
        images(first: 20) { nodes { url } }
        variants(first: 50) {
          nodes { id title sku availableForSale price { amount currencyCode } }
        }
      }
    }
  }
`;

const newProducts = [];
let shop = null;
let newCollections = [];
let cursor = null;

for (let i = 0; i < 4; i++) {
  const data = await gql(catalogQuery, { cursor, includeMeta: i === 0 });
  if (i === 0) {
    shop = data.shop;
    newCollections = data.collections?.nodes ?? [];
  }
  newProducts.push(...(data.products?.nodes ?? []));
  if (!data.products?.pageInfo?.hasNextPage || !data.products?.pageInfo?.endCursor) break;
  cursor = data.products.pageInfo.endCursor;
}

const byHandle = new Map(newProducts.map((p) => [p.handle, p]));
const bySku = new Map();
for (const p of newProducts) {
  for (const v of p.variants?.nodes ?? []) {
    if (v.sku) {
      const list = bySku.get(v.sku) ?? [];
      list.push(p);
      bySku.set(v.sku, list);
    }
  }
}

const activeOld = Object.values(backup.suppliersToReconnect).flat();
const mapped = [];
const missing = [];
const ambiguous = [];

for (const oldItem of activeOld) {
  let match = byHandle.get(oldItem.handle);
  let matchMethod = "handle";

  if (!match && oldItem.skus?.length) {
    const candidates = new Set();
    for (const sku of oldItem.skus) {
      for (const p of bySku.get(sku) ?? []) candidates.add(p);
    }
    if (candidates.size === 1) {
      match = [...candidates][0];
      matchMethod = "sku";
    } else if (candidates.size > 1) {
      ambiguous.push({ oldHandle: oldItem.handle, title: oldItem.title, candidateHandles: [...candidates].map((c) => c.handle) });
      continue;
    }
  }

  if (!match) {
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const titleMatches = newProducts.filter((p) => norm(p.title) === norm(oldItem.title));
    if (titleMatches.length === 1) {
      match = titleMatches[0];
      matchMethod = "title";
    } else if (titleMatches.length > 1) {
      ambiguous.push({ oldHandle: oldItem.handle, title: oldItem.title, candidateHandles: titleMatches.map((c) => c.handle) });
      continue;
    }
  }

  if (!match) {
    missing.push({ handle: oldItem.handle, title: oldItem.title });
    continue;
  }

  mapped.push({
    matchMethod,
    oldHandle: oldItem.handle,
    newHandle: match.handle,
    handleChanged: oldItem.handle !== match.handle,
    oldProductId: oldItem.oldProductId,
    newProductId: match.id,
    title: match.title,
    vendor: match.vendor,
    variantCount: match.variants?.nodes?.length ?? 0,
    imageCount: match.images?.nodes?.length ?? 0,
    availableForSale: match.availableForSale,
  });
}

// Non-destructive cart handoff verification (no order placed)
let checkoutCheck = { ok: false, reason: "No available variant found" };
const firstAvailableVariant = newProducts
  .flatMap((p) => p.variants?.nodes ?? [])
  .find((v) => v.availableForSale);

if (firstAvailableVariant) {
  const cartData = await gql(
    `mutation TestCart($id: ID!) { cartCreate(input: { lines: [{ merchandiseId: $id, quantity: 1 }] }) { cart { id checkoutUrl } userErrors { message } } }`,
    { id: firstAvailableVariant.id },
  );
  const checkoutUrl = cartData.cartCreate?.cart?.checkoutUrl;
  if (checkoutUrl) {
    const headRes = await fetch(checkoutUrl, { method: "GET", redirect: "manual" });
    const location = headRes.headers.get("location") || "";
    const passwordGated = location.includes("/password");
    checkoutCheck = {
      ok: !passwordGated,
      status: headRes.status,
      checkoutHost: new URL(checkoutUrl).host,
      passwordGated,
    };
  }
}

const report = {
  verifiedAt: new Date().toISOString(),
  targetDomain,
  shop,
  counts: {
    publishedProducts: newProducts.length,
    publishedCollections: newCollections.length,
    expectedActiveFromOldStore: activeOld.length,
    matched: mapped.length,
    missing: missing.length,
    ambiguous: ambiguous.length,
    handleChanges: mapped.filter((m) => m.handleChanged).length,
  },
  checkoutCheck,
  mapped,
  missing,
  ambiguous,
};

fs.writeFileSync("migration/id-mapping.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify({ shop, counts: report.counts, checkoutCheck }, null, 2));
