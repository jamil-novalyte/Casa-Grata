import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  defaultHiddenShopifyHandles,
  products as staticProducts,
  rooms as staticRooms,
  shopifyHandle,
  shopifyListings,
  type Product,
} from "@/data/catalog";
import { readAdminCuration } from "@/data/conciergeStore";
import {
  addCartLines,
  cartIsMissing,
  confirmedPrice,
  createCart,
  fetchCart,
  fetchStorefrontCatalog,
  mergeShopifyCatalog,
  readCartId,
  readStorefrontConfig,
  removeCartLines,
  storefrontConfigured,
  StorefrontError,
  updateCartLines,
  writeCartId,
  type ShopifyCart,
  type ShopifyCartLine,
  type ShopifyCollection,
  type ShopifyListing,
} from "@/shopify/storefront";

type CartStatus = "loading" | "ready" | "error" | "unconfigured";

export type RoomSummary = {
  slug: string;
  name: string;
  count: string;
  image: string;
  description: string;
  products: string[];
};

type CartContextValue = {
  lines: ShopifyCartLine[];
  count: number;
  checkoutUrl: string | null;
  subtotal: number | null;
  currency: string;
  status: CartStatus;
  error: string | null;
  configured: boolean;
  products: Product[];
  rooms: RoomSummary[];
  collections: ShopifyCollection[];
  findProduct: (slugOrHandle: string) => Product | undefined;
  productForHandle: (handle: string) => Product | undefined;
  listingFor: (product: Product) => ShopifyListing | undefined;
  priceFor: (product: Product) => { amount: number; confirmed: boolean };
  addVariant: (variantId: string, quantity?: number) => Promise<void>;
  setLineQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : "Shopify could not complete that change.";
}

function expiredCart(error: unknown) {
  return error instanceof StorefrontError && /not found|invalid|expired|does not exist/i.test(error.message);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const config = useMemo(() => readStorefrontConfig(), []);
  const configured = storefrontConfigured(config);
  const [status, setStatus] = useState<CartStatus>(configured ? "loading" : "unconfigured");
  const [error, setError] = useState<string | null>(null);
  const [catalog, setCatalog] = useState<Map<string, ShopifyListing>>(new Map());
  const [shopifyCollections, setShopifyCollections] = useState<ShopifyCollection[]>([]);
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const cartRef = useRef<ShopifyCart | null>(null);
  const catalogRef = useRef(catalog);
  const busy = useRef(Promise.resolve());
  catalogRef.current = catalog;

  const remember = (next: ShopifyCart | null) => {
    cartRef.current = next;
    setCart(next);
    try { writeCartId(localStorage, next?.id ?? null); } catch { /* the bag still works for this visit */ }
  };

  useEffect(() => {
    if (!configured) return;
    let cancelled = false;
    (async () => {
      try {
        const { listings, collections } = await fetchStorefrontCatalog(config);
        if (cancelled) return;
        setCatalog(listings);
        setShopifyCollections(collections);
        const storedId = readCartId(localStorage);
        if (storedId) {
          try {
            const existing = await fetchCart(config, storedId);
            if (cancelled) return;
            if (cartIsMissing(existing, undefined)) writeCartId(localStorage, null);
            else remember(existing);
          } catch (loadError) {
            if (expiredCart(loadError)) writeCartId(localStorage, null);
            else if (!cancelled) setError(messageOf(loadError));
          }
        }
        if (!cancelled) setStatus("ready");
      } catch (loadError) {
        if (!cancelled) {
          setStatus("error");
          setError(messageOf(loadError));
        }
      }
    })();
    return () => { cancelled = true; };
  }, [config, configured]);

  const mergedCatalog = useMemo(() => {
    const curation = readAdminCuration(defaultHiddenShopifyHandles);
    const base = mergeShopifyCatalog(catalog, shopifyCollections, staticProducts, shopifyListings, curation.hiddenHandles);
    const productsWithOverrides = base.products.map((product) => {
      const overrideRoom = curation.roomOverrides[product.slug];
      return overrideRoom ? { ...product, room: overrideRoom } : product;
    });
    return { products: productsWithOverrides, collections: base.collections };
  }, [catalog, shopifyCollections]);

  const liveRooms = useMemo<RoomSummary[]>(() => {
    return staticRooms.map((room) => {
      const roomItems = mergedCatalog.products.filter((product) => product.room === room.name);
      return {
        ...room,
        image: room.image || roomItems[0]?.image || "",
        products: roomItems.map((product) => product.slug),
      };
    });
  }, [mergedCatalog.products]);

  const run = (task: () => Promise<void>) => {
    const next = busy.current.then(task, task);
    busy.current = next.then(() => undefined, () => undefined);
    return next;
  };

  const value = useMemo<CartContextValue>(() => ({
    lines: cart?.lines ?? [],
    count: cart?.lines.reduce((total, line) => total + line.quantity, 0) ?? 0,
    checkoutUrl: cart?.checkoutUrl ?? null,
    subtotal: cart?.subtotal ?? null,
    currency: cart?.currency ?? "USD",
    status,
    error,
    configured,
    products: mergedCatalog.products,
    rooms: liveRooms,
    collections: mergedCatalog.collections,
    findProduct: (slugOrHandle) => mergedCatalog.products.find(
      (item) => item.slug === slugOrHandle || shopifyHandle(item) === slugOrHandle,
    ),
    productForHandle: (handle) => mergedCatalog.products.find(
      (item) => shopifyHandle(item) === handle || item.slug === handle,
    ),
    listingFor: (product) => {
      const handle = shopifyHandle(product);
      return handle ? catalog.get(handle) : undefined;
    },
    priceFor: (product) => {
      const handle = shopifyHandle(product);
      const amount = confirmedPrice(handle ? catalog.get(handle) : undefined);
      return amount == null ? { amount: product.price, confirmed: false } : { amount, confirmed: true };
    },
    addVariant: (variantId, quantity = 1) => run(async () => {
      if (!configured) throw new StorefrontError("Purchasing is not connected.");
      const variant = [...catalogRef.current.values()].flatMap((listing) => listing.variants).find((item) => item.id === variantId);
      if (!variant) throw new StorefrontError("That option is not available to purchase.");
      if (!variant.available) throw new StorefrontError("That option is out of stock.");
      if (variant.quantityAvailable != null && quantity > variant.quantityAvailable) throw new StorefrontError("There are not enough of that option available.");
      setError(null);
      const current = cartRef.current;
      try {
        if (!current) {
          remember(await createCart(config, variantId, quantity));
          return;
        }
        const updated = await addCartLines(config, current.id, variantId, quantity);
        if (!updated) {
          remember(await createCart(config, variantId, quantity));
          return;
        }
        remember(updated);
      } catch (changeError) {
        if (expiredCart(changeError)) {
          cartRef.current = null;
          remember(await createCart(config, variantId, quantity));
          return;
        }
        setError(messageOf(changeError));
        throw changeError;
      }
    }),
    setLineQuantity: (lineId, quantity) => run(async () => {
      const current = cartRef.current;
      if (!current) return;
      setError(null);
      try {
        const updated = quantity < 1
          ? await removeCartLines(config, current.id, lineId)
          : await updateCartLines(config, current.id, lineId, quantity);
        if (!updated && quantity >= 1) {
          writeCartId(localStorage, null);
          cartRef.current = null;
          setCart(null);
          throw new StorefrontError("That bag expired. Add the piece again.");
        }
        remember(updated);
      } catch (changeError) {
        if (expiredCart(changeError)) {
          writeCartId(localStorage, null);
          cartRef.current = null;
          setCart(null);
        }
        setError(messageOf(changeError));
        throw changeError;
      }
    }),
    removeLine: (lineId) => run(async () => {
      const current = cartRef.current;
      if (!current) return;
      setError(null);
      try {
        remember(await removeCartLines(config, current.id, lineId));
      } catch (changeError) {
        if (expiredCart(changeError)) {
          writeCartId(localStorage, null);
          cartRef.current = null;
          setCart(null);
          return;
        }
        setError(messageOf(changeError));
        throw changeError;
      }
    }),
  }), [cart, catalog, config, configured, error, liveRooms, mergedCatalog, status]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
