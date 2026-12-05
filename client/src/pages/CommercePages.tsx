import { useState } from "react";
import { ArrowRight, Check, Eye, Minus, Plus, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { getLook, looks, money, shopifyHandle, supplierName, type Look, type Product } from "@/data/catalog";
import { getProductGalleryImages } from "@/components/productQuickViewState";
import { ProductCard } from "@/components/ProductCard";
import { CollectionBrowser } from "@/components/CollectionBrowser";
import { PurchaseActions } from "@/components/PurchaseActions";
import { useProductQuickView } from "@/components/ProductQuickView";
import { Eyebrow, PageFrame, PrimaryLink, SectionHeading } from "@/components/Storefront";
import { useCart } from "@/contexts/CartContext";

const builtInCollections: Record<string, { title: string; subtitle: string; categories: string[] }> = {
  seating: {
    title: "Seating",
    subtitle: "Sofas, modular sectionals, lounge chairs, chaises, and upholstered ottomans.",
    categories: ["Sofas", "Accent chairs", "Chaises", "Ottomans"],
  },
  tables: {
    title: "Tables",
    subtitle: "Coffee tables, sculptural side tables, and solid-wood dining sets.",
    categories: ["Coffee tables", "Side tables", "Dining tables"],
  },
  beds: {
    title: "Beds",
    subtitle: "Upholstered platform frames and turned-wood four-poster beds.",
    categories: ["Beds"],
  },
  storage: {
    title: "Storage",
    subtitle: "Sideboards, credenzas, and bookcases crafted for living and dining spaces.",
    categories: ["Storage"],
  },
  "lighting-and-objects": {
    title: "Lighting & rugs",
    subtitle: "Table and floor lamps, hand-woven wool rugs, and sculptural finishing accents.",
    categories: ["Lighting", "Rugs", "Wall décor", "Objects"],
  },
};

export function ShopPage() {
  const { products } = useCart();
  return <PageFrame>
    <section className="page-hero"><Eyebrow>The complete furniture edit</Eyebrow><h1>Shop all.<br /><em>Choose with care.</em></h1><p>Every piece in the house, synced live from our Shopify catalog with filters for room, furniture type, price, and color.</p></section>
    <CollectionBrowser items={products} showRoomFilter />
  </PageFrame>;
}

export function CollectionPage({ slug }: { slug: string }) {
  const { products, collections } = useCart();
  const shopifyCollection = collections.find((col) => col.handle === slug);
  const preset = builtInCollections[slug];

  if (shopifyCollection) {
    const handleSet = new Set(shopifyCollection.productHandles);
    const items = products.filter((item) => {
      const h = shopifyHandle(item);
      return (h && handleSet.has(h)) || handleSet.has(item.slug);
    });
    return <PageFrame>
      <section className="page-hero">
        <Eyebrow>Curated collection</Eyebrow>
        <h1>{shopifyCollection.title}.</h1>
        <p>{shopifyCollection.description || `Explore ${items.length} pieces from the ${shopifyCollection.title} collection.`}</p>
      </section>
      <CollectionBrowser items={items} />
    </PageFrame>;
  }

  if (preset) {
    const items = products.filter((item) => preset.categories.includes(item.category));
    return <PageFrame>
      <section className="page-hero">
        <Eyebrow>Category edit</Eyebrow>
        <h1>{preset.title},<br /><em>considered.</em></h1>
        <p>{preset.subtitle}</p>
      </section>
      <CollectionBrowser items={items} />
    </PageFrame>;
  }

  return <PageFrame>
    <div className="static-content">
      <Eyebrow>Collection</Eyebrow>
      <h1>That collection isn’t open yet.</h1>
      <p>Browse our full edit or choose a room to begin.</p>
      <PrimaryLink href="/shop">Browse all furniture</PrimaryLink>
    </div>
  </PageFrame>;
}

export function RoomPage({ slug }: { slug: string }) {
  const { products, rooms } = useCart();
  const room = rooms.find((item) => item.slug === slug);
  if (!room) return <PageFrame><div className="static-content"><Eyebrow>Room edit</Eyebrow><h1>That room is still taking shape.</h1><p>For now, explore the living-room edit.</p><PrimaryLink href="/rooms/living-room">View living room</PrimaryLink></div></PageFrame>;
  const roomProducts = products.filter((product) => product.room === room.name);
  const look = looks.find((item) => item.room === room.name);
  return <PageFrame>
    <section className={`collection-banner ${room.image ? "" : "collection-banner-plain"}`}><div className="collection-banner-copy"><Eyebrow>{room.count} · Room collection</Eyebrow><h2>{room.name},<br /><em>with intention.</em></h2><p>{room.description}{roomProducts.length ? ` Every ${room.name.toLowerCase()} piece is gathered below—narrow by furniture type, price, or finish.` : " Furniture for this room is currently being curated."}</p>{look && <Link className="text-link" href={`/looks/${look.slug}`}>Explore this room in the Lookbook <ArrowRight size={15} /></Link>}</div>{room.image && <div className="collection-banner-image"><img src={room.image} alt={`${room.name} edit from Casa Grata`} /></div>}</section>
    {roomProducts.length ? <><SectionHeading kicker="The collection" title={`All ${room.name.toLowerCase()} pieces.`} copy="Search, then narrow by furniture type, price, and color." /><CollectionBrowser items={roomProducts} /></> : <div className="empty-state"><h2>Nothing listed for the {room.name.toLowerCase()} yet.</h2><p>{room.description}</p><PrimaryLink href="/shop">Browse all furniture</PrimaryLink></div>}
  </PageFrame>;
}

export function StylePage() {
  const { products } = useCart();
  return <PageFrame>
    <section className="page-hero"><Eyebrow>A point of view</Eyebrow><h1>Modern organic,<br /><em>never ordinary.</em></h1><p>Natural tones and tactile materials, balanced by sculptural shapes and considered contrast. A visual starting point—not a rigid set of rules.</p></section>
    <div className="collection-banner"><div className="collection-banner-copy"><Eyebrow>Style notes · 01</Eyebrow><h2>Warmth, shape<br />and a little space.</h2><p>Let one material or silhouette lead. Build around it with softer textures, grounded wood and room to breathe. Introduce a contemporary accent when the room needs a clearer point of view.</p><Link href="/journal/coordinate-oak-and-walnut" className="text-link">Read the material notes <ArrowRight size={15} /></Link></div><div className="collection-banner-image"><img src="/catalog/materials.jpg" alt="Travertine stone, linen, olive wool, and stoneware ceramic palette" /></div></div>
    <SectionHeading kicker="The modern-organic edit" title="A few pieces in the palette." link="/looks" linkText="Open the Lookbook" />
    <div className="product-grid">{products.filter((product) => product.tags.includes("Modern organic")).slice(0, 4).map((product, index) => <ProductCard product={product} index={index} key={product.id} />)}</div>
  </PageFrame>;
}

function ProductGallery({ product }: { product: Product }) {
  const images = getProductGalleryImages(product);
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  return <div className="product-gallery">
    <div className="product-gallery-main"><img src={current.src} alt={current.alt} /></div>
    {images.length > 1 && <div className="product-gallery-thumbs" aria-label="Choose a product image">
      {images.map((image, index) => <button className={`product-gallery-small${index === active ? " is-active" : ""}`} type="button" key={`${image.src}-${index}`} onClick={() => setActive(index)} aria-label={`View image ${index + 1} of ${images.length}`} aria-pressed={index === active}><img src={image.src} alt="" /></button>)}
    </div>}
  </div>;
}

export function ProductPage({ slug }: { slug: string }) {
  const { products, findProduct, priceFor } = useCart();
  const product = findProduct(slug);
  if (!product) return <PageFrame><div className="static-content"><Eyebrow>Product</Eyebrow><h1>That piece isn't in this edit.</h1><PrimaryLink href="/shop">Return to the shop</PrimaryLink></div></PageFrame>;
  const price = priceFor(product);
  const related = products.filter((item) => item.id !== product.id && item.room === product.room).slice(0, 4);
  return <PageFrame className="product-page">
    <section className="product-detail-layout">
      <ProductGallery key={product.slug} product={product} />
      <div className="product-info"><Eyebrow>{product.label} · {product.category}</Eyebrow><h1>{product.name}</h1><div className="product-price-large">{money(price.amount)}</div><p>{product.summary} {product.description}</p>
        <PurchaseActions product={product} />
        <div className="spec-list">{[["Maker", supplierName(product)], ["Dimensions", product.dimensions], ["Materials", product.materials], ["Color", product.color], ["Care", product.care], ["Delivery", product.delivery], ["Returns", product.returns], ["Warranty", product.warranty]].map(([label, value]) => <div className="spec-row" key={label}><span>{label}</span><span>{value}</span></div>)}</div>
      </div>
    </section>
    {related.length > 0 && <section className="product-related"><SectionHeading kicker="Alongside this piece" title="Considered companions." /><div className="product-grid">{related.map((item, index) => <ProductCard product={item} index={index} key={item.id} />)}</div></section>}
  </PageFrame>;
}

function InteractiveLookStage({ look, detailLink = true }: { look: Look; detailLink?: boolean }) {
  const { findProduct, priceFor, listingFor, addVariant, configured } = useCart();
  const { openProduct } = useProductQuickView();
  const [activeSlug, setActiveSlug] = useState<string>(look.hotspots[0]?.productSlug ?? look.productSlugs[0] ?? "");
  const [addingSlug, setAddingSlug] = useState<string | null>(null);
  const [addedSlugs, setAddedSlugs] = useState<Record<string, boolean>>({});

  const resolvedHotspots = look.hotspots
    .map((spot, idx) => ({ ...spot, index: idx + 1, product: findProduct(spot.productSlug) }))
    .filter((spot): spot is typeof spot & { product: Product } => Boolean(spot.product));

  const total = resolvedHotspots.reduce((sum, spot) => sum + priceFor(spot.product).amount, 0);

  const quickAdd = async (product: Product) => {
    const listing = listingFor(product);
    const variant = listing?.variants.find((v) => v.available);
    if (!configured || !variant) {
      openProduct(product);
      return;
    }
    setAddingSlug(product.slug);
    try {
      await addVariant(variant.id, 1);
      setAddedSlugs((prev) => ({ ...prev, [product.slug]: true }));
    } catch {
      openProduct(product);
    } finally {
      setAddingSlug(null);
    }
  };

  return <article className="lookbook-stage">
    <div className="lookbook-scene-wrap">
      <img src={look.image} alt={`${look.title} — ${look.room} architectural scene`} className="lookbook-scene-img" loading="lazy" />
      <div className="lookbook-scene-badge">
        <span>LOOK {look.number}</span>
        <span>·</span>
        <span>{look.room.toUpperCase()}</span>
      </div>
      {resolvedHotspots.map((spot) => {
        const isActive = activeSlug === spot.product.slug;
        return <button
          key={spot.product.slug}
          type="button"
          className={`lookbook-pin ${isActive ? "is-active" : ""}`}
          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          aria-label={`Highlight piece ${spot.index}: ${spot.product.name}`}
          aria-pressed={isActive}
          onMouseEnter={() => setActiveSlug(spot.product.slug)}
          onClick={() => setActiveSlug(spot.product.slug)}
        >
          <span>0{spot.index}</span>
        </button>;
      })}
      <div className="lookbook-scene-palette">{look.mood}</div>
    </div>

    <div className="lookbook-sheet">
      <div className="lookbook-sheet-head">
        <Eyebrow>Chapter {look.number} · {look.room}</Eyebrow>
        <h2>{look.title}</h2>
        <p>{look.copy}</p>
        <blockquote className="lookbook-arch-note">
          <span>Atelier layout note</span>
          <p>{look.architecturalNotes}</p>
        </blockquote>
      </div>

      <div className="lookbook-pieces-list" role="list" aria-label={`Pieces in ${look.title}`}>
        {resolvedHotspots.map((spot) => {
          const isActive = activeSlug === spot.product.slug;
          const amount = priceFor(spot.product).amount;
          const isAdded = Boolean(addedSlugs[spot.product.slug]);
          const isAdding = addingSlug === spot.product.slug;
          return <div
            role="listitem"
            key={spot.product.slug}
            className={`lookbook-piece-row ${isActive ? "is-active" : ""}`}
            onMouseEnter={() => setActiveSlug(spot.product.slug)}
          >
            <span className="lookbook-piece-num">0{spot.index}</span>
            <Link href={`/product/${spot.product.slug}`} className="lookbook-piece-thumb">
              <img src={spot.product.image} alt={spot.product.imageAlt} loading="lazy" />
            </Link>
            <div className="lookbook-piece-meta">
              <Link href={`/product/${spot.product.slug}`} className="lookbook-piece-title">{spot.product.name}</Link>
              <small>{spot.note} · {supplierName(spot.product)}</small>
              <strong>{money(amount)}</strong>
            </div>
            <div className="lookbook-piece-actions">
              <button type="button" className="icon-button lookbook-eye-btn" aria-label={`Quick view ${spot.product.name}`} onClick={() => openProduct(spot.product)}><Eye size={16} /></button>
              <button type="button" className="button button-outline lookbook-add-btn" disabled={isAdding} onClick={() => { void quickAdd(spot.product); }}>
                {isAdded ? <><Check size={13} /> Added</> : isAdding ? "Adding…" : <><ShoppingBag size={13} /> Add</>}
              </button>
            </div>
          </div>;
        })}
      </div>

      <div className="lookbook-sheet-foot">
        <div>
          <span>Complete {resolvedHotspots.length}-piece room</span>
          <strong>{money(total)}</strong>
        </div>
        {detailLink ? (
          <Link className="button button-dark" href={`/looks/${look.slug}`}>Open room study <ArrowRight size={15} /></Link>
        ) : (
          <Link className="button button-dark" href="/styling">Customize for your floorplan <ArrowRight size={15} /></Link>
        )}
      </div>
    </div>
  </article>;
}

export function LooksHubPage() {
  const [roomFilter, setRoomFilter] = useState<string>("All");
  const roomTabs = ["All", ...new Set(looks.map((l) => l.room))];
  const visibleLooks = roomFilter === "All" ? looks : looks.filter((l) => l.room === roomFilter);

  return <PageFrame className="lookbook-hub-page">
    <section className="page-hero lookbook-hero">
      <div>
        <Eyebrow>The Casa Grata Lookbook</Eyebrow>
        <h1>Whole rooms,<br /><em>in conversation.</em></h1>
        <p>Select any numbered pin on a room photograph to inspect proportions, finishes, and live pricing—or add individual pieces straight to your bag.</p>
      </div>
      <div className="lookbook-filter-pills" role="tablist" aria-label="Filter room looks">
        {roomTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={roomFilter === tab}
            className={`lookbook-pill ${roomFilter === tab ? "is-active" : ""}`}
            onClick={() => setRoomFilter(tab)}
          >
            {tab === "All" ? `All chapters (${looks.length})` : tab}
          </button>
        ))}
      </div>
    </section>

    <div className="lookbook-chapters">
      {visibleLooks.map((look) => (
        <InteractiveLookStage key={look.slug} look={look} detailLink />
      ))}
    </div>

    <section className="lookbook-concierge-cta">
      <div>
        <Eyebrow>Complimentary styling advisory</Eyebrow>
        <h2>Furnishing your own floorplan?</h2>
        <p>Share your room dimensions and natural light—our atelier will send back a tailored three-piece pairing note.</p>
      </div>
      <Link className="button button-dark" href="/styling">Request a room pairing <ArrowRight size={15} /></Link>
    </section>
  </PageFrame>;
}

export function LookPage({ slug }: { slug: string }) {
  const { products } = useCart();
  const look = getLook(slug);
  if (!look) return <PageFrame><div className="static-content"><Eyebrow>Lookbook</Eyebrow><h1>This room study is still taking shape.</h1><PrimaryLink href="/looks">Return to the Lookbook</PrimaryLink></div></PageFrame>;
  const alternates = products
    .filter((item) => item.room === look.room && !look.productSlugs.includes(item.slug))
    .slice(0, 4);

  return <PageFrame className="look-detail-page">
    <div style={{ paddingTop: 24 }}>
      <InteractiveLookStage look={look} detailLink={false} />
    </div>
    {alternates.length > 0 && <section className="section-block" style={{ marginTop: 88 }}>
      <SectionHeading kicker={`More for the ${look.room.toLowerCase()}`} title="Alternate pieces in the same register." copy="Swap proportions or wood tones while keeping the same calm palette." link={`/rooms/${look.room.toLowerCase().replace(/\s+/g, "-")}`} linkText={`All ${look.room.toLowerCase()} pieces`} />
      <div className="product-grid">{alternates.map((product, index) => <ProductCard product={product} index={index} key={product.id} />)}</div>
    </section>}
  </PageFrame>;
}

export function CartPage() {
  const { lines, setLineQuantity, removeLine, checkoutUrl, subtotal, status, error, productForHandle } = useCart();
  const ready = lines.length > 0 && checkoutUrl;
  return <PageFrame>
    <section className="page-hero"><Eyebrow>Your bag</Eyebrow><h1>Room for<br /><em>good things.</em></h1><p>Review your saved pieces below, then continue to secure Shopify checkout where shipping and tax are calculated.</p></section>
    {error && <p className="channel-note" role="status">{error}</p>}
    {status === "loading" ? <div className="empty-state"><h2>Opening your bag.</h2></div> : lines.length === 0 ? <div className="empty-state"><h2>Your bag is waiting.</h2><p>Explore the Lookbook or browse by room, then check out in one step.</p><PrimaryLink href="/looks">Explore the Lookbook</PrimaryLink></div> : <div className="cart-layout"><div>{lines.map((line) => {
      const product = productForHandle(line.handle);
      const name = product?.name ?? line.title;
      const image = line.image || product?.image || "";
      const alt = line.imageAlt || product?.imageAlt || name;
      return <article className="cart-line" key={line.id}><img src={image} alt={alt} /><div><h3>{name}</h3><p>{product ? supplierName(product) : "Casa Grata"}{line.variantTitle && line.variantTitle !== "Default Title" ? ` · ${line.variantTitle}` : ""}{line.available ? "" : " · Out of stock"}</p><div className="quantity-control"><button aria-label={`Decrease quantity of ${name}`} onClick={() => { void setLineQuantity(line.id, line.quantity - 1); }}><Minus size={12} /></button><span>{line.quantity}</span><button aria-label={`Increase quantity of ${name}`} onClick={() => { void setLineQuantity(line.id, line.quantity + 1); }}><Plus size={12} /></button><button className="remove-link" onClick={() => { void removeLine(line.id); }}>Remove</button></div></div><strong>{money(line.unitPrice * line.quantity)}</strong></article>;
    })}</div><aside className="cart-summary"><Eyebrow>Order summary</Eyebrow><h2>Ready when you are.</h2><div className="cart-summary-line"><span>Subtotal</span><strong>{subtotal == null ? "—" : money(subtotal)}</strong></div><div className="cart-summary-line"><span>Shipping & tax</span><span>Calculated at checkout</span></div>{ready ? <a className="button button-dark" href={checkoutUrl} style={{ marginTop: 18 }}>Proceed to checkout <ArrowRight size={15} /></a> : <button className="button button-dark" type="button" disabled style={{ marginTop: 18 }}>Proceed to checkout</button>}<Link className="text-link" href="/shop" style={{ marginTop: 15 }}>Continue browsing</Link></aside></div>}
  </PageFrame>;
}
