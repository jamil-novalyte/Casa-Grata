import { Link, useLocation } from "wouter";
import { getArticle, getLook, getRoom } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";

const labels: Record<string, string> = {
  shop: "Shop", rooms: "Rooms", collections: "Collections", styles: "Our style", product: "Products", looks: "Lookbook", styling: "Styling", journal: "Journal", checkout: "Bag", cart: "Bag",
  about: "About", shipping: "Shipping", returns: "Returns", faq: "FAQs", contact: "Contact", privacy: "Privacy", terms: "Terms",
  "modern-organic": "Modern organic",
  seating: "Seating",
  tables: "Tables",
  beds: "Beds",
  storage: "Storage",
  "lighting-and-objects": "Lighting & rugs",
};

export function Breadcrumbs() {
  const [location] = useLocation();
  const { findProduct, collections } = useCart();
  const pathname = location.split("?")[0].replace(/\/$/, "") || "/";
  if (pathname === "/") return null;
  const segments = pathname.split("/").filter(Boolean);
  const paths = segments.map((_, index) => `/${segments.slice(0, index + 1).join("/")}`);

  const labelFor = (path: string): string => {
    const parts = path.split("/").filter(Boolean);
    const [root, slug] = parts;
    if (parts.length < 2) return labels[root] ?? root.replaceAll("-", " ");
    if (root === "rooms") return getRoom(slug)?.name ?? slug.replaceAll("-", " ");
    if (root === "product") return findProduct(slug)?.name ?? slug.replaceAll("-", " ");
    if (root === "collections") return collections.find((c) => c.handle === slug)?.title ?? labels[slug] ?? slug.replaceAll("-", " ");
    if (root === "looks") return getLook(slug)?.title ?? slug.replaceAll("-", " ");
    if (root === "journal") return getArticle(slug)?.title ?? slug.replaceAll("-", " ");
    return labels[slug] ?? slug.replaceAll("-", " ");
  };

  const linkFor = (path: string): string => {
    if (path === "/rooms" || path === "/collections" || path === "/product") return "/shop";
    return path;
  };

  return <nav className="breadcrumbs-wrap" aria-label="Breadcrumb"><ol className="breadcrumbs-list"><li><Link href="/">Home</Link></li>{paths.map((path, index) => <li key={path}><span aria-hidden="true">/</span>{index === paths.length - 1 ? <span aria-current="page">{labelFor(path)}</span> : <Link href={linkFor(path)}>{labelFor(path)}</Link>}</li>)}</ol></nav>;
}
