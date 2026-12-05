import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Link } from "wouter";
import { money, supplierName, type Product } from "@/data/catalog";
import { PurchaseActions } from "@/components/PurchaseActions";
import { useCart } from "@/contexts/CartContext";
import { getProductGalleryImages, nextGalleryImage } from "./productQuickViewState";

type QuickViewContextValue = {
  openProduct: (product: Product) => void;
  closeProduct: () => void;
};

const ProductQuickViewContext = createContext<QuickViewContextValue | null>(null);

export function useProductQuickView() {
  const context = useContext(ProductQuickViewContext);
  if (!context) throw new Error("useProductQuickView must be used inside ProductQuickViewProvider");
  return context;
}

export function ProductQuickViewProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<Product | null>(null);
  const value = useMemo(() => ({
    openProduct: (item: Product) => setProduct(item),
    closeProduct: () => setProduct(null),
  }), []);

  return <ProductQuickViewContext.Provider value={value}>
    {children}
    <ProductQuickViewDialog product={product} onClose={value.closeProduct} />
  </ProductQuickViewContext.Provider>;
}

function ProductQuickViewDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { priceFor } = useCart();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = useMemo(() => product ? getProductGalleryImages(product) : [], [product]);
  const activeImage = images[activeImageIndex] ?? images[0];

  useEffect(() => {
    setActiveImageIndex(0);
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  const close = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    onClose();
  };

  const changeImage = (direction: -1 | 1) => {
    setActiveImageIndex((index) => nextGalleryImage(index, images.length, direction));
  };

  return <dialog
    ref={dialogRef}
    className="product-quick-view-dialog"
    aria-labelledby={product ? `quick-view-title-${product.id}` : undefined}
    onClose={onClose}
    onClick={(event) => { if (event.target === dialogRef.current) close(); }}
  >
    {product && activeImage && <>
      <button className="icon-button quick-view-close" type="button" onClick={close} aria-label="Close product details"><X size={21} /></button>
      <div className="quick-view-layout">
        <section className="quick-view-gallery" aria-label={`${product.name} image gallery`}>
          <div className="quick-view-main-image">
            <img src={activeImage.src} alt={activeImage.alt} />
            {images.length > 1 && <>
              <button className="quick-view-image-nav quick-view-image-prev" type="button" onClick={() => changeImage(-1)} aria-label="View previous product image"><ArrowLeft size={18} /></button>
              <button className="quick-view-image-nav quick-view-image-next" type="button" onClick={() => changeImage(1)} aria-label="View next product image"><ArrowRight size={18} /></button>
              <span className="quick-view-image-count" aria-live="polite">{activeImageIndex + 1} / {images.length}</span>
            </>}
          </div>
          {images.length > 1 && <div className="quick-view-thumbnails" aria-label="Choose a product image">
            {images.map((image, index) => <button
              key={`${image.src}-${index}`}
              type="button"
              className={`quick-view-thumbnail${index === activeImageIndex ? " is-active" : ""}`}
              onClick={() => setActiveImageIndex(index)}
              aria-label={`View image ${index + 1} of ${images.length}: ${image.alt}`}
              aria-pressed={index === activeImageIndex}
            ><img src={image.src} alt="" /></button>)}
          </div>}
          {images.length === 1 && <p className="quick-view-gallery-note">More product photos will appear here when available.</p>}
        </section>

        <section className="quick-view-info">
          <span className="eyebrow">{product.label} · {product.category}</span>
          <h2 id={`quick-view-title-${product.id}`}>{product.name}</h2>
          <div className="quick-view-price">{money(priceFor(product).amount)}</div>
          <p className="quick-view-summary">{product.summary}</p>
          <p className="quick-view-description">{product.description}</p>
          <dl className="quick-view-specs">
            <div><dt>Dimensions</dt><dd>{product.dimensions}</dd></div>
            <div><dt>Materials</dt><dd>{product.materials}</dd></div>
            <div><dt>Color</dt><dd>{product.color}</dd></div>
            <div><dt>Supplier</dt><dd>{supplierName(product)}</dd></div>
            <div><dt>Delivery</dt><dd>{product.delivery}</dd></div>
          </dl>
          <PurchaseActions product={product} />
          <Link href={`/product/${product.slug}`} className="text-link quick-view-full-details" onClick={close}>View full product details <ArrowRight size={15} /></Link>
          {product.sample && <p className="quick-view-disclaimer">Fictional preview product. Images and product details are illustrative and have not been verified with a supplier.</p>}
        </section>
      </div>
    </>}
  </dialog>;
}
