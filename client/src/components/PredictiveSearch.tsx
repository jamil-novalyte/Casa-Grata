import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Search, X } from "lucide-react";
import { money, supplierName } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";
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

export function PredictiveSearch() {
  const { products, rooms, priceFor } = useCart();
  const [location, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => getSearchSuggestions(query, products, rooms, 6),
    [products, query, rooms],
  );

  // Close dropdown on route change
  useEffect(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, [location]);

  // Close on outside click + global "/" or Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onGlobalKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onGlobalKey);
    };
  }, []);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (activeIndex >= 0 && results.products[activeIndex]) {
      navigate(`/product/${results.products[activeIndex].slug}`);
      setOpen(false);
      return;
    }
    const trimmed = query.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    setOpen(false);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((idx) => (idx + 1) % Math.max(results.products.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((idx) => (idx <= 0 ? results.products.length - 1 : idx - 1));
    }
  };

  const hasQuery = query.trim().length > 0;

  return (
    <div className="header-search-band" ref={containerRef}>
      <div className="header-search-inner">
        <form className={`predictive-search-form ${open ? "is-open" : ""}`} onSubmit={submitSearch} role="search">
          <Search size={17} className="predictive-search-icon" aria-hidden="true" />
          <label htmlFor="global-catalog-search" className="sr-only">
            Search all furniture, rooms, and materials
          </label>
          <input
            ref={inputRef}
            id="global-catalog-search"
            type="search"
            autoComplete="off"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(-1);
              setOpen(true);
            }}
            onKeyDown={onKeyDown}
            placeholder={`Search ${products.length}+ pieces — sofas, bedroom sets, walnut, lamps, rugs…`}
            aria-expanded={open}
            aria-controls="predictive-search-dropdown"
            aria-autocomplete="list"
          />
          {hasQuery && (
            <button
              type="button"
              className="predictive-clear-btn"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                setActiveIndex(-1);
                inputRef.current?.focus();
              }}
            >
              <X size={15} />
            </button>
          )}
          <kbd className="predictive-kbd" aria-hidden="true">⌘K</kbd>
          <button type="submit" className="predictive-submit-btn">
            Search <ArrowRight size={14} />
          </button>
        </form>

        {open && (
          <div className="predictive-dropdown" id="predictive-search-dropdown" role="region" aria-label="Search suggestions">
            <div className="predictive-sidebar">
              {!hasQuery ? (
                <>
                  <span className="eyebrow">Popular searches</span>
                  <div className="predictive-chip-list">
                    {featuredQueries.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="predictive-chip"
                        onClick={() => {
                          setQuery(term);
                          setActiveIndex(-1);
                          inputRef.current?.focus();
                        }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <span className="eyebrow">Matching rooms &amp; types</span>
                  {results.suggestions.length > 0 ? (
                    <div className="predictive-shortcut-list">
                      {results.suggestions.map((item) => (
                        <Link
                          key={`${item.kind}-${item.label}`}
                          href={item.href}
                          className="predictive-shortcut-item"
                          onClick={() => setOpen(false)}
                        >
                          <span>
                            <small>{item.kind}</small>
                            <strong>{item.label}</strong>
                          </span>
                          {item.count != null && <span className="mega-count">{item.count}</span>}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="predictive-empty-note">No direct room or category match—try a broader material like “oak”, “linen”, or “boucle”.</p>
                  )}
                </>
              )}

              {!hasQuery && results.suggestions.length > 0 && (
                <div style={{ marginTop: 18 }}>
                  <span className="eyebrow">Browse by room</span>
                  <div className="predictive-shortcut-list">
                    {results.suggestions.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="predictive-shortcut-item"
                        onClick={() => setOpen(false)}
                      >
                        <strong>{item.label}</strong>
                        {item.count != null && <span className="mega-count">{item.count}</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="predictive-results-pane">
              <div className="predictive-results-head">
                <span className="eyebrow">
                  {hasQuery
                    ? `${results.totalProductMatches} ${results.totalProductMatches === 1 ? "piece" : "pieces"} matching “${query.trim()}”`
                    : "Featured pieces"}
                </span>
                {hasQuery && results.totalProductMatches > 0 && (
                  <Link
                    href={`/shop?q=${encodeURIComponent(query.trim())}`}
                    className="text-link"
                    onClick={() => setOpen(false)}
                  >
                    View all {results.totalProductMatches} <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              {results.products.length > 0 ? (
                <div className="predictive-product-grid" role="listbox">
                  {results.products.map((product, index) => {
                    const price = priceFor(product);
                    const isActive = index === activeIndex;
                    return (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        role="option"
                        aria-selected={isActive}
                        className={`predictive-product-item ${isActive ? "is-active" : ""}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => setOpen(false)}
                      >
                        <div className="predictive-product-thumb">
                          <img src={product.image} alt={product.imageAlt} loading="lazy" />
                        </div>
                        <div className="predictive-product-info">
                          <strong><HighlightMatch text={product.name} query={query} /></strong>
                          <small>{product.room} · {supplierName(product)}</small>
                          <span>{money(price.amount)}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="predictive-no-results">
                  <p>No pieces matched “{query.trim()}”.</p>
                  <div className="predictive-chip-list">
                    {featuredQueries.slice(0, 4).map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="predictive-chip"
                        onClick={() => {
                          setQuery(term);
                          inputRef.current?.focus();
                        }}
                      >
                        Try “{term}”
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
