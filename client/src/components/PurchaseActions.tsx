import { useEffect, useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { shopifyHandle, type Product } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";

export function PurchaseActions({ product }: { product: Product }) {
  const cart = useCart();
  const handle = shopifyHandle(product);
  const listing = cart.listingFor(product);
  const [variantId, setVariantId] = useState("");
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const next = listing?.variants.find((variant) => variant.available) ?? listing?.variants[0];
    setVariantId(next?.id ?? "");
    setAdded(false);
    setNotice(null);
  }, [listing, product.slug]);

  const selected = listing?.variants.find((variant) => variant.id === variantId) ?? null;
  const blocked = !handle
    ? "This piece is not mapped to a Shopify product."
    : cart.status === "unconfigured"
      ? "Purchasing is not connected yet."
      : cart.status === "loading"
        ? "Checking availability."
        : cart.status === "error" && !listing
          ? cart.error || "Shopify could not be reached."
          : !listing
            ? "This piece is not published to the Shopify storefront."
            : !selected
              ? "No purchasable option was returned."
              : !selected.available
                ? "That option is out of stock."
                : null;

  const add = async () => {
    if (!selected || blocked) return;
    setPending(true);
    setAdded(false);
    setNotice(null);
    try {
      await cart.addVariant(selected.id, 1);
      setAdded(true);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "The piece could not be added.");
    } finally {
      setPending(false);
    }
  };

  return <div className="purchase-actions">
    {listing && listing.variants.length > 1 && <label className="variant-field">
      <span>Option</span>
      <select value={variantId} onChange={(event) => { setVariantId(event.target.value); setAdded(false); setNotice(null); }}>
        {listing.variants.map((variant) => <option key={variant.id} value={variant.id} disabled={!variant.available}>{variant.title}{variant.available ? "" : " — out of stock"}</option>)}
      </select>
    </label>}
    <button className="button button-dark" type="button" disabled={Boolean(blocked) || pending} onClick={add}>
      <span>{pending ? "Adding to your bag" : added ? "Added to your bag" : "Add to bag"}</span>
      <ShoppingBag size={16} />
    </button>
    {(blocked || notice) && <p className="channel-note" role="status">{notice || blocked}</p>}
    {!blocked && !notice && <p className="channel-note">Checkout opens on Shopify, where payment, tax, and shipping are confirmed. <ArrowRight size={14} /></p>}
  </div>;
}
