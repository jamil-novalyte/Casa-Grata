import { ArrowRight, MoveUpRight } from "lucide-react";
import { Link } from "wouter";
import { articles, looks } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { BrandMonogram, Eyebrow, NewsletterBlock, PageFrame, PrimaryLink, SectionHeading } from "@/components/Storefront";
import { useCart } from "@/contexts/CartContext";

export default function Home() {
  const { products, rooms } = useCart();
  const featured = products.slice(0, 4);
  const stockedRooms = rooms.filter((room) => room.products.length > 0);

  return <PageFrame className="home-page">
    <section className="hero-section">
      <div className="hero-copy">
        <Eyebrow>Curated interiors · Room by room</Eyebrow>
        <h1>A home, <em>more</em><br />considered.</h1>
        <p className="hero-lede">Thoughtful pieces. Warm materials. A room that comes together in its own time.</p>
        <div className="hero-actions">
          <PrimaryLink href="/rooms/living-room">Enter the living room</PrimaryLink>
          <Link href="/looks" className="text-link">Explore the Lookbook <ArrowRight size={15} /></Link>
        </div>
        <div className="hero-note"><span className="hero-note-line" /><span>Modern organic, with a point of view.</span></div>
      </div>
      <div className="hero-image-panel">
        <img src="/catalog/living-hero.jpg" alt="Modern-organic living room in limestone, cream bouclé, olive velvet, and solid walnut" />
        <div className="hero-image-caption"><span>THE LIVING ROOM · LOOK 01</span><span>01 / 0{looks.length}</span></div>
        <Link href="/looks/the-grounded-living-room" className="hero-floating-link"><span>Shop this room</span><MoveUpRight size={16} /></Link>
      </div>
      <span className="hero-index">A quieter kind of statement</span>
    </section>

    <section className="intro-band"><div className="intro-mark"><BrandMonogram className="intro-monogram-mark" /></div><p>Not more things. <em>The right things,</em> brought together with intention.</p><Link href="/looks" aria-label="Open the room Lookbook"><ArrowRight size={17} /></Link></section>

    <section className="section-block room-section">
      <SectionHeading kicker="The house, in chapters" title="Begin with the room." copy="Explore considered edits for the spaces you live in most." link="/looks" linkText="Open the Lookbook" />
      <div className="room-grid">
        {stockedRooms.map((room, index) => <Link href={`/rooms/${room.slug}`} className={`room-tile room-tile-${index + 1}`} key={room.slug}>
          {room.image && <img src={room.image} alt={`${room.name} edit`} loading="lazy" />}
          <span className="room-tile-index">{room.count} · {room.products.length} {room.products.length === 1 ? "piece" : "pieces"}</span><span className="room-tile-content"><span>{room.name}</span><small>{room.description}</small></span><span className="room-tile-arrow"><ArrowRight size={16} /></span>
        </Link>)}
        <Link href="/collections/lighting-and-objects" className="room-tile room-tile-details">
          <img src="/catalog/vessel.jpg" alt="Sculptural ceramic object in warm window light" loading="lazy" />
          <span className="room-tile-index">THE DETAILS</span><span className="room-tile-content"><span>Lighting &amp; rugs</span><small>Lamps, hand-woven wool rugs, and finishing objects.</small></span><span className="room-tile-arrow"><ArrowRight size={16} /></span>
        </Link>
      </div>
    </section>

    <section className="section-block feature-edit-block">
      <div className="feature-edit-visual"><img src="/catalog/living-room.jpg" alt="Sunlit walnut sideboard, ceramic table lamp, and bouclé reading corner" loading="lazy" /><div className="feature-edit-stamp"><span>LOOK</span><strong>01</strong><span>INTERACTIVE</span></div></div>
      <div className="feature-edit-copy"><Eyebrow>Shop the room · Interactive Lookbook</Eyebrow><h2>Whole rooms,<br /><em>composed.</em></h2><p>Tap any numbered pin across our four room studies to inspect proportions, compare wood tones, and add individual pieces straight to your bag.</p><div className="feature-edit-meta"><span>{looks.length} interactive room chapters</span><span>Live pricing &amp; availability</span></div><Link className="button button-dark" href="/looks">Enter the Lookbook <ArrowRight size={16} /></Link></div>
    </section>

    <section className="section-block product-feature-section">
      <SectionHeading kicker="Chosen for the feeling" title="A few good places to begin." copy="Anchor pieces available now, with live options and multi-angle photography." link="/shop" linkText={`View all ${products.length} pieces`} />
      <div className="product-grid">{featured.map((product, index) => <ProductCard product={product} index={index} key={product.id} />)}</div>
    </section>

    <section className="material-story section-block">
      <div className="material-story-copy"><Eyebrow>Materials, mood &amp; meaning</Eyebrow><h2>More texture.<br /><em>Less noise.</em></h2><p>We look for rooms where material, shape and light do the talking—travertine, solid walnut, natural linen, and stoneware. The result is collected, never over-composed.</p><Link href="/styles/modern-organic" className="text-link">Explore the modern-organic point of view <ArrowRight size={15} /></Link></div>
      <div className="material-story-image"><img src="/catalog/materials.jpg" alt="Travertine, olive wool, natural linen, and ceramic vessel on solid walnut" loading="lazy" /><span>THE PALETTE · 01</span></div>
      <div className="material-story-side">Natural forms<br />and a warmer<br />kind of restraint.</div>
    </section>

    <section className="section-block journal-preview">
      <SectionHeading kicker="From the journal" title="Good rooms begin with good questions." copy="Notes on layout, materials, and the small decisions that make a room feel like yours." link="/journal" linkText="Visit the journal" />
      <div className="article-grid home-article-grid">{articles.slice(0, 3).map((article, index) => <Link href={`/journal/${article.slug}`} className="article-card" key={article.slug}><div className="article-image"><img src={article.image} alt={article.title} loading="lazy" /><span className="article-index">0{index + 1}</span></div><span className="article-category">{article.category} <span>·</span> {article.read}</span><h3>{article.title}</h3><span className="text-link">Read the story <ArrowRight size={14} /></span></Link>)}</div>
    </section>

    <section className="lookbook-concierge-cta" style={{ marginBottom: 70 }}>
      <div>
        <Eyebrow>Complimentary styling advisory</Eyebrow>
        <h2>Unsure how two pieces will sit together?</h2>
        <p>Send us your room dimensions and natural light—our studio will reply with a tailored three-piece pairing brief.</p>
      </div>
      <Link className="button button-dark" href="/styling">Request room styling <ArrowRight size={15} /></Link>
    </section>

    <NewsletterBlock />
  </PageFrame>;
}
