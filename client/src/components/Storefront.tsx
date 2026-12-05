import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ArrowDownRight, ArrowRight, Menu, Moon, Search, ShoppingBag, Sun, X } from "lucide-react";
import { storeEmail } from "@/data/catalog";
import { saveNewsletterSignup } from "@/data/conciergeStore";
import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/contexts/ThemeContext";

export function BrandMonogram({ inverse = false, className = "" }: { inverse?: boolean; className?: string }) {
  if (inverse) {
    return <span className={`brand-monogram-wrap ${className}`} aria-hidden="true">
      <img src="/logo-mark-light.png" alt="" className="brand-logo-img" />
    </span>;
  }
  return <span className={`brand-monogram-wrap ${className}`} aria-hidden="true">
    <img src="/logo-mark-dark.png" alt="" className="brand-logo-img brand-logo-for-light" />
    <img src="/logo-mark-light.png" alt="" className="brand-logo-img brand-logo-for-dark" />
  </span>;
}

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" className={`brand-mark ${inverse ? "brand-mark-inverse" : ""}`} aria-label="Casa Grata — home">
    <BrandMonogram inverse={inverse} className="brand-symbol-mark" />
    <span className="brand-word"><strong>CASA GRATA</strong><small>INTERIOR ATELIER</small></span>
  </Link>;
}

const furnitureCategories = [
  { slug: "seating", label: "Seating", detail: "Sofas, sectionals, chairs, chaises & ottomans", match: ["Sofas", "Accent chairs", "Chaises", "Ottomans"] },
  { slug: "tables", label: "Tables", detail: "Coffee, side & solid-wood dining tables", match: ["Coffee tables", "Side tables", "Dining tables"] },
  { slug: "beds", label: "Beds", detail: "Upholstered linen & turned-wood frames", match: ["Beds"] },
  { slug: "storage", label: "Storage", detail: "Sideboards, credenzas & bookcases", match: ["Storage"] },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [furnitureOpen, setFurnitureOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const furnitureMenu = useRef<HTMLDivElement>(null);
  const { count, products, rooms, collections } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [location, navigate] = useLocation();
  const path = location.split("?")[0];
  const closeMenus = () => { setOpen(false); setFurnitureOpen(false); };
  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = search.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    setSearchOpen(false);
    closeMenus();
  };
  useEffect(() => { setFurnitureOpen(false); setOpen(false); }, [location]);
  useEffect(() => {
    if (!furnitureOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!furnitureMenu.current?.contains(event.target as Node)) setFurnitureOpen(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setFurnitureOpen(false); };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [furnitureOpen]);

  const stockedRooms = rooms.filter((room) => room.products.length > 0);
  const forthcomingRooms = rooms.filter((room) => room.products.length === 0);
  const isLightingRoute = path === "/collections/lighting-and-objects";
  const isFurnitureRoute = (path === "/shop" || path.startsWith("/rooms") || path.startsWith("/collections")) && !isLightingRoute;

  return <>
    <div className="notice-bar"><span>CASA GRATA · INTERIOR ATELIER</span><span className="notice-divider">/</span><span>Curated room by room · Complimentary styling advisory</span></div>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu-button" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <BrandMark />
        <nav className={`primary-nav ${open ? "primary-nav-open" : ""}`} aria-label="Primary navigation">
          <div className={`nav-menu ${furnitureOpen ? "nav-menu-open" : ""}`} ref={furnitureMenu}>
            <button className={`nav-menu-button ${isFurnitureRoute ? "is-current" : ""}`} type="button" aria-expanded={furnitureOpen} aria-controls="furniture-mega-menu" onClick={() => setFurnitureOpen((value) => !value)}><span className="nav-index">01</span>Furniture<span className="nav-mark" aria-hidden="true" /></button>
            {furnitureOpen && <div className="house-index mega-menu-two-col" id="furniture-mega-menu">
              <div className="mega-col mega-col-intro">
                <span className="eyebrow">The house</span>
                <p>Shop by the room you’re furnishing, or narrow directly by piece.</p>
                <Link className="button button-dark mega-all-btn" href="/shop" onClick={closeMenus}>View all pieces ({products.length}) <ArrowRight size={14} /></Link>
                {forthcomingRooms.length > 0 && <small className="mega-forthcoming">Forthcoming chapters: {forthcomingRooms.map((r) => r.name).join(" · ")}</small>}
              </div>

              <div className="mega-col">
                <span className="eyebrow mega-col-heading">By room</span>
                <div className="mega-links-list" role="menu">
                  {stockedRooms.map((room) => {
                    const pieces = room.products.length;
                    const current = path === `/rooms/${room.slug}`;
                    return <Link className={`mega-link-card ${current ? "is-current" : ""}`} href={`/rooms/${room.slug}`} role="menuitem" key={room.slug} onClick={closeMenus}>
                      <div>
                        <span className="house-room-index">{room.count}</span>
                        <strong>{room.name}</strong>
                        <small>{room.description}</small>
                      </div>
                      <span className="mega-count">{pieces}</span>
                    </Link>;
                  })}
                </div>
              </div>

              <div className="mega-col">
                <span className="eyebrow mega-col-heading">By category</span>
                <div className="mega-links-list" role="menu">
                  {furnitureCategories.map((cat) => {
                    const countInCat = products.filter((p) => cat.match.includes(p.category)).length;
                    const current = path === `/collections/${cat.slug}`;
                    return <Link className={`mega-link-card ${current ? "is-current" : ""}`} href={`/collections/${cat.slug}`} role="menuitem" key={cat.slug} onClick={closeMenus}>
                      <div>
                        <strong>{cat.label}</strong>
                        <small>{cat.detail}</small>
                      </div>
                      <span className="mega-count">{countInCat}</span>
                    </Link>;
                  })}
                  {collections.slice(0, 2).map((col) => (
                    <Link className={`mega-link-card ${path === `/collections/${col.handle}` ? "is-current" : ""}`} href={`/collections/${col.handle}`} role="menuitem" key={col.handle} onClick={closeMenus}>
                      <div>
                        <strong>{col.title}</strong>
                        <small>Curated Shopify collection</small>
                      </div>
                      <span className="mega-count">{col.productHandles.length}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>}
          </div>
          <Link className={isLightingRoute ? "is-current" : ""} href="/collections/lighting-and-objects" onClick={closeMenus}><span className="nav-index">02</span>Lighting &amp; Rugs</Link>
          <Link className={path.startsWith("/looks") ? "is-current" : ""} href="/looks" onClick={closeMenus}><span className="nav-index">03</span>Lookbook</Link>
          <Link className={path.startsWith("/journal") ? "is-current" : ""} href="/journal" onClick={closeMenus}><span className="nav-index">04</span>Journal</Link>
          <Link className={path.startsWith("/styling") ? "is-current" : ""} href="/styling" onClick={closeMenus}><span className="nav-index">05</span>Styling</Link>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-trigger" aria-label="Search" onClick={() => setSearchOpen((value) => !value)}><Search size={19} /></button>
          <button className="icon-button theme-toggle" aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} aria-pressed={theme === "dark"} onClick={toggleTheme}>{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}<span className="theme-toggle-label">{theme === "light" ? "Dark" : "Light"}</span></button>
          <Link href="/cart" className="bag-link" aria-label={`Bag, ${count} items`}><ShoppingBag size={19} /><span>Bag</span><span className="bag-count">{count}</span></Link>
        </div>
      </div>
      {searchOpen && <form className="search-popover" onSubmit={submitSearch} role="search"><label className="sr-only" htmlFor="site-search">Search the edit</label><input id="site-search" autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search rooms, materials, pieces…" /><button className="button button-dark" type="submit">Search <ArrowRight size={15} /></button><button className="icon-button" type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button></form>}
    </header>
  </>;
}

export function SiteFooter() {
  const { rooms } = useCart();
  const stockedRooms = rooms.filter((room) => room.products.length > 0);
  return <footer className="site-footer">
    <div className="footer-top">
      <div className="footer-brand"><BrandMark inverse /><p>A considered way to bring a room together—thoughtful furniture, lighting, and objects selected room by room.</p></div>
      <div className="footer-column"><p className="eyebrow">Explore</p><Link href="/looks">Room Lookbook</Link>{(stockedRooms.length ? stockedRooms : rooms).map((room) => <Link href={`/rooms/${room.slug}`} key={room.slug}>{room.name}</Link>)}<Link href="/collections/lighting-and-objects">Lighting &amp; Rugs</Link><Link href="/shop">All furniture</Link></div>
      <div className="footer-column"><p className="eyebrow">The Atelier</p><Link href="/styling">Complimentary Styling</Link><Link href="/about">About Casa Grata</Link><Link href="/styles/modern-organic">Our Style</Link><Link href="/journal">Journal</Link><Link href="/shipping">Shipping</Link><Link href="/returns">Returns</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact</Link></div>
      <div className="footer-signoff"><span className="eyebrow">A home, thoughtfully considered</span><img src="/logo-mark-light.png" alt="Casa Grata monogram" className="footer-monogram-img" /><Link href="/styling">Request room styling <ArrowRight size={14} /></Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Casa Grata · Interior Atelier</span><span>Designed for rooms that feel like you.</span><span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span></div>
  </footer>;
}

export function PageFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <main className={`page-frame ${className}`}>{children}</main>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`eyebrow ${className}`}>{children}</div>;
}

export function SectionHeading({ kicker, title, copy, link, linkText = "Explore the edit", align = "left" }: { kicker?: string; title: string; copy?: string; link?: string; linkText?: string; align?: "left" | "center" }) {
  return <div className={`section-heading section-heading-${align}`}>
    <div>{kicker && <Eyebrow>{kicker}</Eyebrow>}<h2>{title}</h2>{copy && <p>{copy}</p>}</div>
    {link && <Link href={link} className="text-link">{linkText} <ArrowRight size={15} /></Link>}
  </div>;
}

export function DemoNote({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return <div className={`demo-note ${compact ? "demo-note-compact" : ""}`}><span className="demo-note-mark">i</span><span>{children}</span></div>;
}

export function PrimaryLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <Link href={href} className={`button ${light ? "button-light" : "button-dark"}`}>{children}<ArrowDownRight size={16} /></Link>;
}

export function NewsletterBlock() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return <section className="newsletter-block">
    <div><Eyebrow>Notes from the edit</Eyebrow><h2>A room worth returning to.</h2><p>Design notes, newly arrived pieces, and the occasional room story.</p></div>
    <form className="newsletter-form" onSubmit={(event) => {
      event.preventDefault();
      if (!email.trim()) return;
      saveNewsletterSignup(email);
      setSubmitted(true);
    }}>
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required disabled={submitted} />
      <button type="submit" aria-label="Join the newsletter" disabled={submitted}>{submitted ? "On the list" : "Join the list"} <ArrowRight size={15} /></button>
      <small>{submitted ? `Thank you — we’ll share new room edits with ${email.trim()}. Questions anytime: ${storeEmail}.` : "Occasional dispatches on materials, layout, and new arrivals."}</small>
    </form>
  </section>;
}
