import { describe, expect, it } from "vitest";
import { defaultHiddenShopifyHandles, looks, products, shopifyHandle, shopifyListings, unmappedProductSlugs, visibleCuratedProducts } from "@/data/catalog";
import {
  cartCreateMutation,
  cartIsMissing,
  cartLinesAddMutation,
  cartLinesRemoveMutation,
  cartLinesUpdateMutation,
  cartQuery,
  mergeShopifyCatalog,
  parseCart,
  parseListing,
  parseListings,
  productsByHandleQuery,
  readCartId,
  storefrontCatalogQuery,
  storefrontConfigured,
  storefrontEndpoint,
  synthesizeProductFromListing,
  writeCartId,
} from "./storefront";

const storage = () => {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };
};

describe("shopify product mapping", () => {
  it("gives every curated piece an explicit handle", () => {
    expect(unmappedProductSlugs()).toEqual([]);
    expect(products.every((product) => shopifyListings[product.slug]?.handle === shopifyHandle(product))).toBe(true);
  });

  it("asks Shopify for each handle by name, not by title", () => {
    const query = productsByHandleQuery(["brass-marble-floor-lamp", "slot-table-lamp"]);
    expect(query).toContain('product(handle: "brass-marble-floor-lamp")');
    expect(query).toContain('product(handle: "slot-table-lamp")');
    expect(query).not.toContain("title:");
  });

  it("queries products and collections dynamically in storefrontCatalogQuery", () => {
    expect(storefrontCatalogQuery).toContain("products(first: 250");
    expect(storefrontCatalogQuery).toContain("collections(first: 50)");
    expect(storefrontCatalogQuery).toContain("images(first: 20)");
  });

  it("hides off-brand default handles and validates every Lookbook hotspot", () => {
    const visible = visibleCuratedProducts();
    expect(visible.length).toBe(products.length - defaultHiddenShopifyHandles.length);
    const visibleSlugs = new Set(visible.map((p) => p.slug));
    for (const look of looks) {
      expect(look.hotspots.length).toBeGreaterThanOrEqual(3);
      for (const spot of look.hotspots) {
        expect(visibleSlugs.has(spot.productSlug)).toBe(true);
      }
    }
  });
});

describe("dynamic shopify catalog sync", () => {
  it("synthesizes brand-new Shopify products and filters out gift cards", () => {
    const giftCard = parseListing({
      id: "gid://shopify/Product/10",
      handle: "gift-card",
      title: "Gift Card",
      productType: "giftcard",
      availableForSale: false,
      variants: { nodes: [] },
    })!;
    const newStudyDesk = parseListing({
      id: "gid://shopify/Product/99",
      handle: "atelier-solid-walnut-writing-desk",
      title: "Atelier Solid Walnut Writing Desk",
      vendor: "Studio Madera",
      productType: "Home Office Desks",
      tags: ["Study", "Walnut"],
      description: "Hand-finished solid walnut writing desk for quiet work at home. Dimensions 54\" W x 26\" D x 30\" H. Material: Solid American walnut.",
      availableForSale: true,
      images: {
        nodes: [
          { url: "https://cdn.shopify.com/desk-1.jpg", altText: "Front of walnut desk" },
          { url: "https://cdn.shopify.com/desk-2.jpg", altText: "Joinery detail" },
        ],
      },
      variants: {
        nodes: [{
          id: "gid://shopify/ProductVariant/990",
          title: "Natural Walnut",
          availableForSale: true,
          price: { amount: "1450.00", currencyCode: "USD" },
          selectedOptions: [{ name: "Finish", value: "Natural Walnut" }],
        }],
      },
    })!;
    const curatedLamp = parseListing({
      id: "gid://shopify/Product/38",
      handle: "slot-table-lamp",
      title: "Slot Table Lamp",
      vendor: "Misewell",
      productType: "Lamps",
      availableForSale: true,
      images: {
        nodes: [
          { url: "https://cdn.shopify.com/lamp-1.jpg", altText: "Lamp front" },
          { url: "https://cdn.shopify.com/lamp-2.jpg", altText: "Lamp lit" },
          { url: "https://cdn.shopify.com/lamp-3.jpg", altText: "Lamp detail" },
        ],
      },
      variants: {
        nodes: [{
          id: "gid://shopify/ProductVariant/380",
          title: "Default Title",
          availableForSale: true,
          price: { amount: "875.00", currencyCode: "USD" },
          selectedOptions: [{ name: "Title", value: "Default Title" }],
        }],
      },
    })!;

    const synthesized = synthesizeProductFromListing(newStudyDesk);
    expect(synthesized.room).toBe("Study");
    expect(synthesized.supplier).toBe("Studio Madera");
    expect(synthesized.price).toBe(1450);
    expect(synthesized.images).toHaveLength(2);
    expect(shopifyHandle(synthesized)).toBe("atelier-solid-walnut-writing-desk");

    const listingsMap = new Map([
      [giftCard.handle, giftCard],
      [curatedLamp.handle, curatedLamp],
      [newStudyDesk.handle, newStudyDesk],
    ]);
    const merged = mergeShopifyCatalog(
      listingsMap,
      [{ id: "c1", handle: "new-arrivals", title: "New Arrivals", description: "", image: "", productHandles: ["atelier-solid-walnut-writing-desk", "gift-card"] }],
      products,
      shopifyListings,
    );

    expect(merged.products.map((p) => p.slug)).toEqual(["slot-table-lamp", "atelier-solid-walnut-writing-desk"]);
    expect(merged.products[0].price).toBe(875);
    expect(merged.products[0].images).toHaveLength(3);
    expect(merged.collections[0].productHandles).toEqual(["atelier-solid-walnut-writing-desk"]);
  });
});

describe("shopify cart persistence", () => {
  it("keeps only a Shopify cart id", () => {
    const bag = storage();
    expect(readCartId(bag)).toBeNull();
    writeCartId(bag, "gid://shopify/Cart/abc?key=secret");
    expect(readCartId(bag)).toBe("gid://shopify/Cart/abc?key=secret");
    writeCartId(bag, null);
    expect(readCartId(bag)).toBeNull();
  });

  it("drops a stored value that is not a cart id", () => {
    const bag = storage();
    bag.setItem("casa-grata-shopify-cart-id", "demo-cart");
    expect(readCartId(bag)).toBeNull();
  });

  it("treats a null cart with no errors as expired", () => {
    expect(cartIsMissing(null, undefined)).toBe(true);
    expect(cartIsMissing(null, [{ message: "Throttled" }])).toBe(false);
  });
});

describe("shopify responses", () => {
  it("reads a product and its variants", () => {
    const listings = parseListings({
      p0: {
        id: "gid://shopify/Product/1",
        handle: "slot-table-lamp",
        title: "Slot Table Lamp",
        availableForSale: true,
        variants: { nodes: [{ id: "gid://shopify/ProductVariant/9", title: "Default", availableForSale: false, quantityAvailable: 0, price: { amount: "850.0", currencyCode: "USD" }, selectedOptions: [{ name: "Title", value: "Default" }] }] },
      },
      p1: null,
    });
    expect(listings.get("slot-table-lamp")?.variants[0]).toMatchObject({ id: "gid://shopify/ProductVariant/9", available: false, price: 850 });
    expect(listings.has("missing")).toBe(false);
  });

  it("reads cart lines and ignores a cart without a checkout url", () => {
    const cart = parseCart({
      id: "gid://shopify/Cart/1",
      checkoutUrl: "https://curated-home-ysimq51x.myshopify.com/cart/c/1",
      cost: { subtotalAmount: { amount: "850.0", currencyCode: "USD" } },
      lines: { nodes: [{ id: "gid://shopify/CartLine/1", quantity: 2, merchandise: { id: "gid://shopify/ProductVariant/9", title: "Default", availableForSale: true, price: { amount: "425.0", currencyCode: "USD" }, product: { handle: "slot-table-lamp", title: "Slot Table Lamp" } } }] },
    });
    expect(cart?.lines[0]).toMatchObject({ handle: "slot-table-lamp", quantity: 2, unitPrice: 425 });
    expect(parseCart({ id: "gid://shopify/Cart/1" })).toBeNull();
  });

  it("builds the store endpoint only when a public token is present", () => {
    const config = { storeDomain: "curated-home-ysimq51x.myshopify.com", publicToken: "", apiVersion: "2026-10" };
    expect(storefrontConfigured(config)).toBe(false);
    expect(storefrontEndpoint({ ...config, publicToken: "public" })).toBe("https://curated-home-ysimq51x.myshopify.com/api/2026-10/graphql.json");
    expect(cartCreateMutation).toContain("cartCreate");
    expect(cartQuery).toContain("checkoutUrl");
    expect(cartLinesAddMutation).toContain("cartLinesAdd");
    expect(cartLinesUpdateMutation).toContain("cartLinesUpdate");
    expect(cartLinesRemoveMutation).toContain("cartLinesRemove");
  });
});
