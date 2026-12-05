import { STOREFRONT_API_VERSION } from "@shared/const";
import type { Product, ProductImage } from "@/data/catalog";

export { STOREFRONT_API_VERSION };

const CART_ID_KEY = "casa-grata-shopify-cart-id";

export type StorefrontConfig = {
  storeDomain: string;
  publicToken: string;
  apiVersion: string;
};

export type ShopifyVariant = {
  id: string;
  title: string;
  available: boolean;
  quantityAvailable: number | null;
  price: number;
  currency: string;
  options: { name: string; value: string }[];
};

export type ShopifyListing = {
  id: string;
  handle: string;
  title: string;
  available: boolean;
  variants: ShopifyVariant[];
  vendor?: string;
  productType?: string;
  tags?: string[];
  description?: string;
  featuredImage?: ProductImage;
  images?: ProductImage[];
};

export type ShopifyCollection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: string;
  productHandles: string[];
};

export type ShopifyCartLine = {
  id: string;
  variantId: string;
  handle: string;
  title: string;
  variantTitle: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  image: string;
  imageAlt: string;
  available: boolean;
};

export type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  lines: ShopifyCartLine[];
  subtotal: number;
  currency: string;
};

type GraphqlError = { message: string };
type GraphqlResult<T> = { data?: T; errors?: GraphqlError[] };

const variantFields = `
  id
  title
  availableForSale
  selectedOptions { name value }
  price { amount currencyCode }
  image { url altText }
`;

const productNodeFields = `
  id
  handle
  title
  vendor
  productType
  tags
  description
  availableForSale
  featuredImage { url altText }
  images(first: 20) { nodes { url altText } }
  variants(first: 50) { nodes { ${variantFields} } }
`;

const cartFields = `
  id
  checkoutUrl
  cost { subtotalAmount { amount currencyCode } }
  lines(first: 50) {
    nodes {
      id
      quantity
      merchandise {
        ... on ProductVariant {
          id
          title
          availableForSale
          price { amount currencyCode }
          image { url altText }
          product { handle title }
        }
      }
    }
  }
`;

export const storefrontCatalogQuery = `
  query StorefrontCatalog($cursor: String, $includeCollections: Boolean!) {
    products(first: 250, after: $cursor) {
      pageInfo { hasNextPage endCursor }
      nodes { ${productNodeFields} }
    }
    collections(first: 50) @include(if: $includeCollections) {
      nodes {
        id
        handle
        title
        description
        image { url altText }
        products(first: 100) {
          nodes { handle }
        }
      }
    }
  }
`;

export const cartCreateMutation = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

export const cartQuery = `
  query Cart($id: ID!) {
    cart(id: $id) { ${cartFields} }
  }
`;

export const cartLinesAddMutation = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

export const cartLinesUpdateMutation = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

export const cartLinesRemoveMutation = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

export function readStorefrontConfig(source: Window["__MANUS_CONFIG__"] | undefined = typeof window === "undefined" ? undefined : window.__MANUS_CONFIG__): StorefrontConfig {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  const rawDomain = source?.shopifyStoreDomain || viteEnv.VITE_SHOPIFY_STORE_DOMAIN || "curated-home-ysimq51x.myshopify.com";
  const rawToken = source?.shopifyStorefrontToken || viteEnv.VITE_SHOPIFY_STOREFRONT_PUBLIC_TOKEN || "";
  const domain = rawDomain.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return {
    storeDomain: domain,
    publicToken: rawToken.trim(),
    apiVersion: source?.shopifyApiVersion || STOREFRONT_API_VERSION,
  };
}

export function storefrontConfigured(config: StorefrontConfig) {
  return Boolean(config.storeDomain && config.publicToken);
}

export function storefrontEndpoint(config: StorefrontConfig) {
  return `https://${config.storeDomain}/api/${config.apiVersion}/graphql.json`;
}

export function productsByHandleQuery(handles: string[]) {
  const selections = handles.map((handle, index) => {
    const alias = `p${index}`;
    return `${alias}: product(handle: ${JSON.stringify(handle)}) {
      ${productNodeFields}
    }`;
  });
  return `query ProductsByHandle {\n${selections.join("\n")}\n}`;
}

export function readCartId(storage: Pick<Storage, "getItem">) {
  const value = storage.getItem(CART_ID_KEY);
  return value && value.startsWith("gid://shopify/Cart/") ? value : null;
}

export function writeCartId(storage: Pick<Storage, "setItem" | "removeItem">, id: string | null) {
  if (!id) storage.removeItem(CART_ID_KEY);
  else storage.setItem(CART_ID_KEY, id);
}

export function cartIsMissing(cart: ShopifyCart | null, errors: GraphqlError[] | undefined) {
  if (errors?.some((error) => /not found|invalid|expired|does not exist/i.test(error.message))) return true;
  return cart === null && !errors?.length;
}

function moneyAmount(value: { amount?: string; currencyCode?: string } | null | undefined) {
  const amount = Number(value?.amount);
  return {
    amount: Number.isFinite(amount) ? amount : 0,
    currency: value?.currencyCode || "USD",
  };
}

function asVariant(node: {
  id?: string;
  title?: string;
  availableForSale?: boolean;
  quantityAvailable?: number | null;
  selectedOptions?: { name?: string; value?: string }[];
  price?: { amount?: string; currencyCode?: string };
  image?: { url?: string; altText?: string | null } | null;
} | null): ShopifyVariant | null {
  if (!node?.id) return null;
  const price = moneyAmount(node.price);
  return {
    id: node.id,
    title: node.title || "Default",
    available: Boolean(node.availableForSale),
    quantityAvailable: typeof node.quantityAvailable === "number" ? node.quantityAvailable : null,
    price: price.amount,
    currency: price.currency,
    options: (node.selectedOptions ?? []).flatMap((option) => option.name && option.value ? [{ name: option.name, value: option.value }] : []),
  };
}

type RawListingNode = {
  id?: string;
  handle?: string;
  title?: string;
  vendor?: string;
  productType?: string;
  tags?: string[];
  description?: string;
  availableForSale?: boolean;
  featuredImage?: { url?: string; altText?: string | null } | null;
  images?: { nodes?: { url?: string; altText?: string | null }[] };
  variants?: { nodes?: Parameters<typeof asVariant>[0][] };
};

export function parseListing(node: RawListingNode | null): ShopifyListing | null {
  if (!node?.id || !node.handle) return null;
  const title = node.title || node.handle;
  const images = (node.images?.nodes ?? []).flatMap((item) => item?.url ? [{ src: item.url, alt: item.altText || title }] : []);
  const featuredImage = node.featuredImage?.url
    ? { src: node.featuredImage.url, alt: node.featuredImage.altText || title }
    : images[0];
  return {
    id: node.id,
    handle: node.handle,
    title,
    available: Boolean(node.availableForSale),
    vendor: node.vendor?.trim() || undefined,
    productType: node.productType?.trim() || undefined,
    tags: node.tags?.filter(Boolean) ?? [],
    description: node.description?.trim() || undefined,
    featuredImage,
    images: images.length ? images : (featuredImage ? [featuredImage] : []),
    variants: (node.variants?.nodes ?? []).flatMap((variant) => {
      const parsed = asVariant(variant);
      return parsed ? [parsed] : [];
    }),
  };
}

export function parseListings(data: Record<string, unknown> | null | undefined) {
  const listings = new Map<string, ShopifyListing>();
  if (!data) return listings;
  for (const value of Object.values(data)) {
    const listing = parseListing(value as RawListingNode);
    if (listing) listings.set(listing.handle, listing);
  }
  return listings;
}

type RawCollectionNode = {
  id?: string;
  handle?: string;
  title?: string;
  description?: string;
  image?: { url?: string; altText?: string | null } | null;
  products?: { nodes?: { handle?: string }[] };
};

export function parseCollection(node: RawCollectionNode | null): ShopifyCollection | null {
  if (!node?.id || !node.handle) return null;
  const productHandles = (node.products?.nodes ?? []).flatMap((item) => item?.handle ? [item.handle] : []);
  return {
    id: node.id,
    handle: node.handle,
    title: node.title || node.handle,
    description: node.description?.trim() || "",
    image: node.image?.url || "",
    productHandles,
  };
}

type RawCart = {
  id?: string;
  checkoutUrl?: string;
  cost?: { subtotalAmount?: { amount?: string; currencyCode?: string } };
  lines?: {
    nodes?: {
      id?: string;
      quantity?: number;
      merchandise?: {
        id?: string;
        title?: string;
        availableForSale?: boolean;
        price?: { amount?: string; currencyCode?: string };
        image?: { url?: string; altText?: string | null } | null;
        product?: { handle?: string; title?: string };
      };
    }[];
  };
} | null;

export function parseCart(cart: RawCart): ShopifyCart | null {
  if (!cart?.id || !cart.checkoutUrl) return null;
  const subtotal = moneyAmount(cart.cost?.subtotalAmount);
  const lines = (cart.lines?.nodes ?? []).flatMap((line) => {
    const merchandise = line.merchandise;
    if (!line.id || !merchandise?.id || !merchandise.product?.handle || !line.quantity) return [];
    const price = moneyAmount(merchandise.price);
    return [{
      id: line.id,
      variantId: merchandise.id,
      handle: merchandise.product.handle,
      title: merchandise.product.title || merchandise.product.handle,
      variantTitle: merchandise.title || "",
      quantity: line.quantity,
      unitPrice: price.amount,
      currency: price.currency,
      image: merchandise.image?.url || "",
      imageAlt: merchandise.image?.altText || merchandise.product.title || "",
      available: Boolean(merchandise.availableForSale),
    }];
  });
  return { id: cart.id, checkoutUrl: cart.checkoutUrl, lines, subtotal: subtotal.amount, currency: subtotal.currency };
}

function userErrorMessage(errors: { message?: string }[] | undefined) {
  return errors?.map((error) => error.message).filter(Boolean).join(" ") || "";
}

export class StorefrontError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorefrontError";
  }
}

export async function storefrontRequest<T>(config: StorefrontConfig, query: string, variables?: Record<string, unknown>, fetchImpl: typeof fetch = fetch): Promise<T> {
  if (!storefrontConfigured(config)) throw new StorefrontError("Purchasing is not connected.");
  let response: Response;
  try {
    response = await fetchImpl(storefrontEndpoint(config), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": config.publicToken,
      },
      body: JSON.stringify({ query, variables }),
    });
  } catch {
    throw new StorefrontError("Shopify could not be reached. Try again in a moment.");
  }
  if (!response.ok) throw new StorefrontError("Shopify did not accept the request.");
  const body = await response.json() as GraphqlResult<T>;
  if (body.errors?.length) throw new StorefrontError(body.errors.map((error) => error.message).join(" "));
  if (!body.data) throw new StorefrontError("Shopify returned an empty response.");
  return body.data;
}

type CartPayload = { cart: RawCart; userErrors?: { field?: string[] | null; message?: string }[] };

function cartFromPayload(payload: CartPayload | null | undefined) {
  const message = userErrorMessage(payload?.userErrors);
  if (message) throw new StorefrontError(message);
  return parseCart(payload?.cart ?? null);
}

export async function fetchListings(config: StorefrontConfig, handles: string[], fetchImpl?: typeof fetch) {
  if (handles.length === 0) return new Map<string, ShopifyListing>();
  const data = await storefrontRequest<Record<string, unknown>>(config, productsByHandleQuery(handles), undefined, fetchImpl);
  return parseListings(data);
}

type CatalogPagePayload = {
  products?: {
    pageInfo?: { hasNextPage?: boolean; endCursor?: string | null };
    nodes?: RawListingNode[];
  };
  collections?: {
    nodes?: RawCollectionNode[];
  };
};

export async function fetchStorefrontCatalog(config: StorefrontConfig, fetchImpl?: typeof fetch): Promise<{
  listings: Map<string, ShopifyListing>;
  collections: ShopifyCollection[];
}> {
  const listings = new Map<string, ShopifyListing>();
  let collections: ShopifyCollection[] = [];
  let cursor: string | null = null;

  for (let page = 0; page < 4; page++) {
    const data: CatalogPagePayload = await storefrontRequest<CatalogPagePayload>(
      config,
      storefrontCatalogQuery,
      { cursor, includeCollections: page === 0 },
      fetchImpl,
    );
    for (const node of data.products?.nodes ?? []) {
      const parsed = parseListing(node);
      if (parsed) listings.set(parsed.handle, parsed);
    }
    if (page === 0) {
      collections = (data.collections?.nodes ?? [])
        .map((node) => parseCollection(node))
        .filter((item): item is ShopifyCollection => item !== null);
    }
    if (!data.products?.pageInfo?.hasNextPage || !data.products.pageInfo.endCursor) break;
    cursor = data.products.pageInfo.endCursor;
  }

  return { listings, collections };
}

export async function fetchCart(config: StorefrontConfig, id: string, fetchImpl?: typeof fetch) {
  const data = await storefrontRequest<{ cart: RawCart }>(config, cartQuery, { id }, fetchImpl);
  return parseCart(data.cart);
}

export async function createCart(config: StorefrontConfig, variantId: string, quantity: number, fetchImpl?: typeof fetch) {
  const data = await storefrontRequest<{ cartCreate: CartPayload }>(config, cartCreateMutation, {
    lines: [{ merchandiseId: variantId, quantity }],
  }, fetchImpl);
  const cart = cartFromPayload(data.cartCreate);
  if (!cart) throw new StorefrontError("Shopify did not return a cart.");
  return cart;
}

export async function addCartLines(config: StorefrontConfig, cartId: string, variantId: string, quantity: number, fetchImpl?: typeof fetch) {
  const data = await storefrontRequest<{ cartLinesAdd: CartPayload }>(config, cartLinesAddMutation, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  }, fetchImpl);
  return cartFromPayload(data.cartLinesAdd);
}

export async function updateCartLines(config: StorefrontConfig, cartId: string, lineId: string, quantity: number, fetchImpl?: typeof fetch) {
  const data = await storefrontRequest<{ cartLinesUpdate: CartPayload }>(config, cartLinesUpdateMutation, {
    cartId,
    lines: [{ id: lineId, quantity }],
  }, fetchImpl);
  return cartFromPayload(data.cartLinesUpdate);
}

export async function removeCartLines(config: StorefrontConfig, cartId: string, lineId: string, fetchImpl?: typeof fetch) {
  const data = await storefrontRequest<{ cartLinesRemove: CartPayload }>(config, cartLinesRemoveMutation, {
    cartId,
    lineIds: [lineId],
  }, fetchImpl);
  return cartFromPayload(data.cartLinesRemove);
}

export function confirmedPrice(listing: ShopifyListing | undefined) {
  if (!listing?.variants.length) return null;
  const available = listing.variants.filter((variant) => variant.available);
  const pool = available.length ? available : listing.variants;
  return Math.min(...pool.map((variant) => variant.price));
}

export function isExcludedShopifyListing(listing: ShopifyListing) {
  const type = (listing.productType ?? "").toLowerCase();
  const handle = listing.handle.toLowerCase();
  return type === "giftcard" || type === "gift card" || handle === "gift-card";
}

function matchRoomKeyword(text: string): string | null {
  const s = text.toLowerCase();
  if (/\b(outdoor|patio|terrace|garden|porch)\b/.test(s)) return "Outdoor";
  if (/\b(entryway|foyer|hallway|mudroom)\b/.test(s)) return "Entryway";
  if (/\b(study|home office|desk|workspace)\b/.test(s)) return "Study";
  if (/\b(bedroom|bed frame|headboard|nightstand|dresser|four-poster|platform bed|twin|queen|king)\b/.test(s)) return "Bedroom";
  if (/\b(dining|bar stool|counter stool|kitchen table)\b/.test(s)) return "Dining room";
  if (/\b(living room|living)\b/.test(s)) return "Living room";
  return null;
}

export function inferRoomFromShopify(listing: ShopifyListing, memberCollections: ShopifyCollection[] = []): string {
  for (const col of memberCollections) {
    const matched = matchRoomKeyword(`${col.handle.replaceAll("-", " ")} ${col.title}`);
    if (matched) return matched;
  }
  const tagText = (listing.tags ?? []).join(" ");
  return (
    matchRoomKeyword(tagText)
    ?? matchRoomKeyword(`${listing.productType ?? ""} ${listing.title}`)
    ?? "Living room"
  );
}

export function inferCategoryFromShopify(listing: ShopifyListing): string {
  const s = `${listing.productType ?? ""} ${listing.title}`.toLowerCase();
  if (/\b(rug|runner)\b/.test(s)) return "Rugs";
  if (/\b(lamp|sconce|pendant|chandelier|lighting)\b/.test(s)) return "Lighting";
  if (/\b(mirror|wall art|artwork|poster)\b/.test(s)) return "Wall décor";
  if (/\b(bed|headboard)\b/.test(s)) return "Beds";
  if (/\b(dining table|dining set)\b/.test(s)) return "Dining tables";
  if (/\b(side table|end table|accent table|pedestal)\b/.test(s)) return "Side tables";
  if (/\b(coffee table|cocktail table|table set)\b/.test(s)) return "Coffee tables";
  if (/\b(chaise|daybed)\b/.test(s)) return "Chaises";
  if (/\b(ottoman|pouf|bench)\b/.test(s)) return "Ottomans";
  if (/\b(sectional|sofa|couch|loveseat|settee)\b/.test(s)) return "Sofas";
  if (/\b(chair|armchair|recliner|stool)\b/.test(s)) return "Accent chairs";
  if (/\b(bookcase|sideboard|credenza|cabinet|shelving|dresser|console|storage)\b/.test(s)) return "Storage";
  return "Objects";
}

function cleanPlainDescription(raw: string | undefined, fallbackTitle: string): { summary: string; description: string } {
  if (!raw) {
    return {
      summary: `${fallbackTitle}, selected for the Casa Grata edit.`,
      description: `${fallbackTitle}. Review options and availability above before continuing to checkout.`,
    };
  }
  const normalized = raw
    .replace(/([a-z])([A-Z])/g, "$1. $2")
    .replace(/\s+/g, " ")
    .trim();
  const firstSentenceMatch = normalized.match(/^[^.!?]+[.!?]/);
  const summary = firstSentenceMatch ? firstSentenceMatch[0].trim() : normalized.slice(0, 120).trim();
  const description = normalized.length > 420 ? `${normalized.slice(0, 417).trimEnd()}…` : normalized;
  return { summary, description };
}

function inferSpecField(listing: ShopifyListing, kind: "dimensions" | "materials" | "color"): string {
  const options = listing.variants.flatMap((v) => v.options);
  if (kind === "color") {
    const colorOpt = options.find((opt) => /color|colour|finish|fabric/i.test(opt.name));
    if (colorOpt?.value && colorOpt.value !== "Default Title") return colorOpt.value;
    const text = `${listing.title} ${listing.description ?? ""}`;
    const colorMatch = text.match(/\b(Cream|Ivory|Walnut|Oak|Linen|Olive|Beige|Sand|Brass|Marble|White|Black|Grey|Gray|Natural|Terracotta|Bronze)\b/i);
    return colorMatch ? colorMatch[1][0].toUpperCase() + colorMatch[1].slice(1).toLowerCase() : "Natural";
  }
  if (kind === "dimensions") {
    const desc = listing.description ?? "";
    const dimMatch = desc.match(/(\d+(?:\.\d+)?\s*(?:"|in\.?|inches|ft)?\s*[×xX]\s*\d+(?:\.\d+)?(?:\s*(?:"|in\.?|inches|ft)?\s*[×xX]\s*\d+(?:\.\d+)?)?\s*(?:"|in\.?|inches|ft|H|W|D|L)?)/);
    if (dimMatch) return dimMatch[1].trim();
    const sizeOpt = options.find((opt) => /size|dimension/i.test(opt.name));
    if (sizeOpt?.value && sizeOpt.value !== "Default Title") return sizeOpt.value;
    return "See selected option at checkout";
  }
  const desc = listing.description ?? "";
  const matMatch = desc.match(/Material(?:s)?[:\s]+([^.;\n]{4,80})/i);
  if (matMatch) return matMatch[1].trim();
  const known = ["boucle", "solid wood", "walnut", "white oak", "oak", "linen", "velvet", "marble", "ceramic", "stoneware", "brass", "wool", "leather"];
  const found = known.filter((m) => desc.toLowerCase().includes(m) || listing.title.toLowerCase().includes(m));
  if (found.length) return found.map((m) => m[0].toUpperCase() + m.slice(1)).join(", ");
  return "Maker-specified materials";
}

export function synthesizeProductFromListing(listing: ShopifyListing, memberCollections: ShopifyCollection[] = []): Product {
  const room = inferRoomFromShopify(listing, memberCollections);
  const category = inferCategoryFromShopify(listing);
  const label = category === "Lighting" || category === "Wall décor" || category === "Objects" ? "Objects & light" : room;
  const price = confirmedPrice(listing) ?? 0;
  const images = listing.images?.length
    ? listing.images
    : listing.featuredImage
      ? [listing.featuredImage]
      : [];
  const primaryImage = images[0] ?? { src: "/catalog/living-room.jpg", alt: listing.title };
  const { summary, description } = cleanPlainDescription(listing.description, listing.title);
  const cleanTags = [...new Set([
    room,
    category,
    ...(listing.vendor ? [listing.vendor] : []),
    ...(listing.tags ?? []).filter((tag) => !/shopify collective/i.test(tag)),
  ])];

  return {
    id: listing.id,
    slug: listing.handle,
    shopifyHandle: listing.handle,
    supplier: listing.vendor || "Partner studio",
    name: listing.title,
    category,
    room,
    price,
    channel: "direct",
    image: primaryImage.src,
    imageAlt: primaryImage.alt || listing.title,
    images,
    label,
    summary,
    description,
    dimensions: inferSpecField(listing, "dimensions"),
    materials: inferSpecField(listing, "materials"),
    care: "Follow the maker's care instructions included with your piece.",
    delivery: "Ships directly from the maker or partner studio; method confirmed at checkout.",
    returns: "Maker return terms apply and are confirmed at checkout before payment.",
    warranty: "Covered under the maker's standard warranty where applicable.",
    color: inferSpecField(listing, "color"),
    tags: cleanTags,
    sample: false,
  };
}

export function mergeShopifyCatalog(
  listingsMap: Map<string, ShopifyListing>,
  collections: ShopifyCollection[],
  curatedProducts: Product[],
  curatedHandleMap: Record<string, { handle: string; supplier: string }>,
  hiddenHandles: Iterable<string> = [],
): { products: Product[]; collections: ShopifyCollection[] } {
  const hiddenSet = new Set(hiddenHandles);
  const validListings = new Map<string, ShopifyListing>();
  for (const [handle, listing] of listingsMap.entries()) {
    if (!isExcludedShopifyListing(listing) && !hiddenSet.has(handle)) {
      validListings.set(handle, listing);
    }
  }

  if (validListings.size === 0) {
    const filteredCurated = curatedProducts.filter((p) => {
      const h = p.shopifyHandle ?? curatedHandleMap[p.slug]?.handle ?? p.slug;
      return !hiddenSet.has(h);
    });
    return { products: filteredCurated, collections: [] };
  }

  const collectionsByProduct = new Map<string, ShopifyCollection[]>();
  for (const col of collections) {
    for (const handle of col.productHandles) {
      const list = collectionsByProduct.get(handle) ?? [];
      list.push(col);
      collectionsByProduct.set(handle, list);
    }
  }

  const seenHandles = new Set<string>();
  const merged: Product[] = [];

  // 1. Enrich curated products that are active in Shopify (preserving editorial copy & curated order)
  for (const curated of curatedProducts) {
    const handle = curated.shopifyHandle ?? curatedHandleMap[curated.slug]?.handle ?? curated.slug;
    const listing = validListings.get(handle);
    if (!listing) continue;
    seenHandles.add(handle);
    const livePrice = confirmedPrice(listing);
    const liveImages = listing.images && listing.images.length > 0 ? listing.images : curated.images;
    const primaryImage = liveImages?.[0]?.src || listing.featuredImage?.src || curated.image;
    const memberCols = collectionsByProduct.get(handle) ?? [];
    const collectionRoom = memberCols.length ? matchRoomKeyword(memberCols.map((c) => `${c.handle} ${c.title}`).join(" ")) : null;

    merged.push({
      ...curated,
      shopifyHandle: handle,
      supplier: listing.vendor || curatedHandleMap[curated.slug]?.supplier || curated.supplier,
      room: collectionRoom ?? curated.room,
      price: livePrice ?? curated.price,
      image: primaryImage,
      imageAlt: liveImages?.[0]?.alt || curated.imageAlt,
      images: liveImages,
      sample: false,
    });
  }

  // 2. Append any brand-new Shopify products added in Shopify Admin (newest / newly discovered items!)
  for (const [handle, listing] of validListings.entries()) {
    if (seenHandles.has(handle)) continue;
    merged.push(synthesizeProductFromListing(listing, collectionsByProduct.get(handle) ?? []));
  }

  const cleanCollections = collections
    .map((col) => ({
      ...col,
      productHandles: col.productHandles.filter((h) => validListings.has(h)),
    }))
    .filter((col) => col.productHandles.length > 0 && !/^(frontpage|hydrogen)$/i.test(col.handle));

  return { products: merged, collections: cleanCollections };
}
