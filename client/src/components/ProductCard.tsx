import { Eye } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@/data/catalog";
import { money, supplierName } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";
import { useCompare } from "@/contexts/CompareContext";
import { useProductQuickView } from "@/components/ProductQuickView";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { slugs, toggle } = useCompare();
  const { priceFor } = useCart();
  const { openProduct } = useProductQuickView();
  const price = priceFor(product);
  const isSelected = slugs.includes(product.slug);
  return <article className="product-card" style={{ "--card-index": index } as React.CSSProperties}>
    <div className="product-image-shell">
      <Link href={`/product/${product.slug}`} className="product-image-wrap" aria-label={product.name}>
        <img src={product.image} alt={product.imageAlt} loading="lazy" className="product-image" />
        <span className="product-channel">{supplierName(product)}</span>
      </Link>
      <button
        type="button"
        className="product-quick-btn"
        aria-label={`Quick view ${product.name}`}
        onClick={() => openProduct(product)}
      >
        <Eye size={14} />
        <span>Quick view</span>
      </button>
    </div>
    <div className="product-card-info">
      <div>
        <Link href={`/product/${product.slug}`} className="product-name product-name-link">{product.name}</Link>
        <p>{product.summary}</p>
      </div>
      <div className="product-price"><span>{money(price.amount)}</span></div>
    </div>
    <button className="compare-select" type="button" aria-pressed={isSelected} disabled={!isSelected && slugs.length >= 4} onClick={() => toggle(product.slug)}>{isSelected ? "Added to compare" : slugs.length >= 4 ? "Compare limit reached" : "Add to compare"}</button>
  </article>;
}
