import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Eye, Search, X } from "lucide-react";
import { money, supplierName } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";
import { useProductQuickView } from "@/components/ProductQuickView";
import { featuredQueries, getSearchSuggestions } from "./searchSuggestions";

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(trimmed.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return <>
    {text.slice(0, idx)}
    <mark className="search-highlight">{text.slice(idx, idx + trimmed.length)}</mark>
    {text.slice(idx + trimmed.length)}
  </>;
}

export function SearchTriggerButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      className="atelier-search-pill"
      aria-label="Open search"
      onClick={onOpen}
    >
      <Search size={15} aria-hidden="true" />
      <span className="atelier-search-pill-text">Search</span>
      <kbd className="atelier-search-pill-kbd" aria-hidden="true">⌘K</kbd>
    </button>
  );
}

export function PredictiveSearch({ open, onOpen, onClose }: { open: boolean; onOpen: () => void; onClose: () => void }) {
  const { products, rooms, priceFor } = useCart();
  const { openProduct } = useProductQuickView();
  const [location, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => getSearchSuggestions(query, products, rooms, 8),
    [products, query, rooms],
  );

  // Close overlay on route change
  useEffect(() => {
    onClose();
    setActiveIndex(-1);
  }, [location, onClose]);

  // Focus input & lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open]);

  // Global Cmd/Ctrl+K or "/" shortcut & Escape to close
  useEffect(() => {
    const onGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) onClose();
        else onOpen();
        return;
      }
      if (event.key === "Escape" && open) {
        event.preventDefault();
        onClose();
        return;
      }
      if (
        event.key === "/"
        && !open
        && !(event.target instanceof HTMLInputElement)
        && !(event.target instanceof HTMLTextAreaElement)
        && !(event.target instanceof HTMLSelectElement)
      ) {
        event.preventDefault();
        onOpen();
      }
    };
    document.addEventListener("keydown", onGlobalKey);
    return () => document.removeEventListener("keydown", onGlobalKey);
  }, [onClose, onOpen, open]);

  if (!open) return null;

  const hasQuery = query.trim().length > 0;
  const stockedRooms = rooms.filter((r) => r.products.length > 0);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (activeIndex >= 0 && results.products[activeIndex]) {
      navigate(`/product/${results.products[activeIndex].slug}`);
      onClose();
      return;
    }
    const trimmed = query.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    onClose();
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((idx) => (idx + 1) % Math.max(results.products.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((idx) => (idx <= 0 ? results.products.length - 1 : idx - 1));
    }
  };

  return (
    <div
      className="atelier-search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search Casa Grata catalog"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="atelier-search-studio">
        <div className="atelier-studio-inner">
          <div className="atelier-studio-top">
            <span className="eyebrow">Casa Grata · Archive Search · {products.length} pieces live</span>
            <button type="button" className="atelier-studio-close" onClick={onClose} aria-label="Close search">
              <span>Close</span>
              <kbd>ESC</kbd>
              <X size={18} />
            </button>
          </div>

          <form className="atelier-studio-form" onSubmit={submitSearch} role="search">
            <Search size={24} className="atelier-studio-icon" aria-hidden="true" />
            <label htmlFor="atelier-studio-input" className="sr-only">
              Search furniture, rooms, and materials
            </label>
            <input
              ref={inputRef}
              id="atelier-studio-input"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(-1);
              }}
              onKeyDown={onInputKeyDown}
              placeholder="What are you furnishing?"
              aria-autocomplete="list"
            />
            {hasQuery && (
              <button
                type="button"
                className="atelier-studio-clear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
              >
                <X size={18} />
              </button>
            )}
            <button type="submit" className="atelier-studio-go" aria-label="View all search results">
              <ArrowRight size={20} />
            </button>
          </form>

          <div className="atelier-studio-chips" aria-label="Quick search filters">
            {stockedRooms.map((room) => (
              <Link
                key={room.slug}
                href={`/rooms/${room.slug}`}
                className="atelier-chip atelier-chip-room"
                onClick={onClose}
              >
                {room.name} <span>{room.products.length}</span>
              </Link>
            ))}
            <span className="atelier-chip-sep" aria-hidden="true" />
            {featuredQueries.map((term) => {
              const active = query.trim().toLowerCase() === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  className={`atelier-chip ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setQuery(active ? "" : term);
                    setActiveIndex(-1);
                    inputRef.current?.focus();
                  }}
                >
                  {term}
                </button>
              );
            })}
          </div>

          <div className="atelier-studio-body">
            <div className="atelier-studio-meta">
              <span className="eyebrow">
                {hasQuery
                  ? `${results.totalProductMatches} ${results.totalProductMatches === 1 ? "piece" : "pieces"} matching “${query.trim()}”`
                  : "Curated places to begin"}
              </span>
              {hasQuery && results.suggestions.length > 0 && (
                <div className="atelier-inline-shortcuts">
                  {results.suggestions.slice(0, 3).map((item) => (
                    <Link key={`${item.kind}-${item.label}`} href={item.href} className="atelier-inline-shortcut" onClick={onClose}>
                      {item.label} {item.count != null ? `(${item.count})` : ""} <ArrowRight size={12} />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {results.products.length > 0 ? (
              <div className="atelier-gallery-grid" role="listbox">
                {results.products.map((product, index) => {
                  const price = priceFor(product);
                  const isActive = index === activeIndex;
                  return (
                    <article
                      key={product.id}
                      role="option"
                      aria-selected={isActive}
                      className={`atelier-gallery-card ${isActive ? "is-active" : ""}`}
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      <div className="atelier-gallery-media">
                        <Link href={`/product/${product.slug}`} className="atelier-gallery-img-link" onClick={onClose}>
                          <img src={product.image} alt={product.imageAlt} loading="lazy" />
                        </Link>
                        <button
                          type="button"
                          className="atelier-gallery-qv"
                          aria-label={`Quick view ${product.name}`}
                          onClick={() => {
                            onClose();
                            openProduct(product);
                          }}
                        >
                          <Eye size={13} /> Quick view
                        </button>
                      </div>
                      <Link href={`/product/${product.slug}`} className="atelier-gallery-info" onClick={onClose}>
                        <strong><HighlightMatch text={product.name} query={query} /></strong>
                        <div className="atelier-gallery-sub">
                          <small>{product.room} · {supplierName(product)}</small>
                          <span>{money(price.amount)}</span>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="atelier-no-matches">
                <p>No pieces matched “{query.trim()}”.</p>
                <small>Try a material like walnut, oak, linen, bouclé, or marble—or browse all {products.length} pieces.</small>
              </div>
            )}
          </div>

          <div className="atelier-studio-foot">
            <span>
              {hasQuery
                ? `Showing ${results.products.length} of ${results.totalProductMatches} matches`
                : `Searching all ${products.length} live pieces across Casa Grata`}
            </span>
            <Link
              href={hasQuery ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop"}
              className="text-link"
              onClick={onClose}
            >
              {hasQuery ? `View all ${results.totalProductMatches} results in Shop` : `Browse all ${products.length} pieces`} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
