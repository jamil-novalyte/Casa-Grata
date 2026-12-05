import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { CartProvider, useCart } from "@/contexts/CartContext";
import { ProductQuickViewProvider } from "@/components/ProductQuickView";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { CompareProvider } from "@/contexts/CompareContext";
import { SiteFooter, SiteHeader } from "@/components/Storefront";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CompareDock } from "@/components/CompareDock";
import Home from "@/pages/Home";
import { CartPage, CollectionPage, LookPage, LooksHubPage, ProductPage, RoomPage, ShopPage, StylePage } from "@/pages/CommercePages";
import { ArticlePage, JournalPage } from "@/pages/JournalPages";
import { AboutPage, ContactPage, FAQPage, PrivacyPage, ReturnsPage, ShippingPage, StylingPage, TermsPage } from "@/pages/ContentPages";
import { getArticle as awaitArticle, getLook as awaitLook, getRoom as awaitRoom } from "@/data/catalog";

function RouteMeta() {
  const [location] = useLocation();
  const { findProduct, collections } = useCart();
  useEffect(() => {
    const cleanPath = location.split("?")[0];
    const titleMap: Record<string, string> = {
      "/": "Casa Grata | A Considered Way to Furnish",
      "/shop": "Shop All Furniture | Casa Grata",
      "/looks": "Room Lookbook | Casa Grata",
      "/styling": "Complimentary Room Styling | Casa Grata",
      "/rooms/living-room": "Living Room Edit | Casa Grata",
      "/rooms/dining-room": "Dining Room Edit | Casa Grata",
      "/rooms/bedroom": "Bedroom Edit | Casa Grata",
      "/styles/modern-organic": "Modern Organic Style | Casa Grata",
      "/journal": "Journal | Casa Grata",
      "/about": "About | Casa Grata",
      "/shipping": "Shipping | Casa Grata",
      "/returns": "Returns | Casa Grata",
      "/privacy": "Privacy | Casa Grata",
      "/terms": "Terms | Casa Grata",
      "/faq": "Frequently Asked Questions | Casa Grata",
      "/contact": "Contact | Casa Grata",
      "/cart": "Your Bag | Casa Grata",
      "/checkout": "Your Bag | Casa Grata",
    };
    const match = cleanPath.match(/^\/product\/([^/]+)/);
    const journalMatch = cleanPath.match(/^\/journal\/([^/]+)/);
    const lookMatch = cleanPath.match(/^\/looks\/([^/]+)/);
    const roomMatch = cleanPath.match(/^\/rooms\/([^/]+)/);
    const collectionMatch = cleanPath.match(/^\/collections\/([^/]+)/);
    const product = match ? findProduct(match[1]) : null;
    const article = journalMatch ? awaitArticle(journalMatch[1]) : null;
    const look = lookMatch ? awaitLook(lookMatch[1]) : null;
    const room = roomMatch ? awaitRoom(roomMatch[1]) : null;
    const colSlug = collectionMatch?.[1];
    const colTitle = colSlug ? (collections.find((c) => c.handle === colSlug)?.title ?? colSlug.replaceAll("-", " ")) : null;
    const detailTitle = product
      ? `${product.name} | Casa Grata`
      : article
        ? `${article.title} | Journal | Casa Grata`
        : look
          ? `${look.title} | Lookbook | Casa Grata`
          : room
            ? `${room.name} Edit | Casa Grata`
            : colTitle
              ? `${colTitle[0].toUpperCase()}${colTitle.slice(1)} | Casa Grata`
              : undefined;
    document.title = detailTitle ?? titleMap[cleanPath] ?? "Casa Grata | A Considered Way to Furnish";
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = `Explore ${detailTitle?.replace(" | Casa Grata", "") ?? "considered rooms, furniture and home objects"} at Casa Grata Interior Atelier.`;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription && description) ogDescription.content = description.content;
  }, [collections, findProduct, location]);
  return null;
}

function Router() {
  return <>
    <RouteMeta />
    <SiteHeader />
    <Breadcrumbs />
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/shop" component={ShopPage} />
      <Route path="/collections/:slug">{(params) => <CollectionPage slug={params.slug} />}</Route>
      <Route path="/rooms/:slug">{(params) => <RoomPage slug={params.slug} />}</Route>
      <Route path="/styles/modern-organic" component={StylePage} />
      <Route path="/product/:slug">{(params) => <ProductPage slug={params.slug} />}</Route>
      <Route path="/looks" component={LooksHubPage} />
      <Route path="/looks/:slug">{(params) => <LookPage slug={params.slug} />}</Route>
      <Route path="/styling" component={StylingPage} />
      <Route path="/cart" component={CartPage} />
      <Route path="/checkout" component={CartPage} />
      <Route path="/journal" component={JournalPage} />
      <Route path="/journal/:slug">{(params) => <ArticlePage slug={params.slug} />}</Route>
      <Route path="/about" component={AboutPage} />
      <Route path="/shipping" component={ShippingPage} />
      <Route path="/returns" component={ReturnsPage} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route><main className="page-frame"><section className="static-content"><div className="eyebrow">404 · not found</div><h1>This page has<br /><em>left the room.</em></h1><p>We couldn’t find this page. Try the Lookbook or return to the home edit.</p><a className="button button-dark" href="/">Back to home</a></section></main></Route>
    </Switch>
    <SiteFooter />
    <CompareDock />
  </>;
}

export default function App() {
  return <ThemeProvider defaultTheme="light" switchable><CartProvider><CompareProvider><ProductQuickViewProvider><Router /></ProductQuickViewProvider></CompareProvider></CartProvider></ThemeProvider>;
}
