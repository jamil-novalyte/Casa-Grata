import { useEffect, useMemo, useState } from "react";
import { useSearch } from "wouter";
import type { Product } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/contexts/CartContext";

const priceBands = ["Any price", "Under $500", "$500 to $1,500", "$1,500 to $3,000", "$3,000 and up"] as const;

function inPriceBand(price: number, band: (typeof priceBands)[number]) {
  if (band === "Under $500") return price < 500;
  if (band === "$500 to $1,500") return price >= 500 && price < 1500;
  if (band === "$1,500 to $3,000") return price >= 1500 && price < 3000;
  if (band === "$3,000 and up") return price >= 3000;
  return true;
}

export function CollectionBrowser({ items, showRoomFilter = false }: { items: Product[]; showRoomFilter?: boolean }) {
  const { products: liveCatalog, rooms } = useCart();
  const searchString = useSearch();
  const params = useMemo(() => new URLSearchParams(searchString), [searchString]);
  const initialQuery = params.get("q") ?? "";
  const initialCategory = params.get("category") ?? "All types";

  const [term, setTerm] = useState(initialQuery);
  const [room, setRoom] = useState("All rooms");
  const [category, setCategory] = useState(initialCategory);
  const [price, setPrice] = useState<(typeof priceBands)[number]>("Any price");
  const [color, setColor] = useState("Any color");
  const [sort, setSort] = useState("curated");

  useEffect(() => {
    const q = params.get("q");
    if (q !== null) setTerm(q);
    const cat = params.get("category");
    if (cat !== null) setCategory(cat);
  }, [params]);

  const source = showRoomFilter ? liveCatalog : items;
  const roomScoped = useMemo(() => source.filter((product) => room === "All rooms" || product.room === room), [source, room]);
  const categories = useMemo(() => [...new Set(roomScoped.map((product) => product.category))].sort(), [roomScoped]);
  const colors = useMemo(() => [...new Set(roomScoped.map((product) => product.color))].sort(), [roomScoped]);

  const matchedCategory = useMemo(() => {
    if (category === "All types") return "All types";
    const exact = categories.find((c) => c.toLowerCase() === category.toLowerCase());
    return exact ?? "All types";
  }, [categories, category]);

  const activeColor = colors.includes(color) ? color : "Any color";

  const filtered = useMemo(() => {
    const query = term.trim().toLowerCase();
    const result = source.filter((product) => {
      const haystack = `${product.name} ${product.summary} ${product.category} ${product.materials} ${product.color} ${product.tags.join(" ")}`.toLowerCase();
      return (!query || haystack.includes(query))
        && (room === "All rooms" || product.room === room)
        && (matchedCategory === "All types" || product.category === matchedCategory)
        && (activeColor === "Any color" || product.color === activeColor)
        && inPriceBand(product.price, price);
    });
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [source, term, room, matchedCategory, price, activeColor, sort]);

  const clear = () => {
    setTerm("");
    setRoom("All rooms");
    setCategory("All types");
    setPrice("Any price");
    setColor("Any color");
    setSort("curated");
  };
  const narrowed = Boolean(term) || room !== "All rooms" || matchedCategory !== "All types" || price !== "Any price" || activeColor !== "Any color";

  return <>
    <div className="collection-toolbar">
      <div className="collection-filters">
        <label className="sr-only" htmlFor="filter-search">Search furniture</label>
        <input id="filter-search" type="search" value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Search by name, material, or color…" />
        {showRoomFilter && <>
          <label className="sr-only" htmlFor="filter-room">Room</label>
          <select id="filter-room" value={room} onChange={(event) => setRoom(event.target.value)}>
            <option>All rooms</option>
            {rooms.filter((item) => item.products.length > 0).map((item) => <option key={item.slug}>{item.name}</option>)}
          </select>
        </>}
        <label className="sr-only" htmlFor="filter-type">Furniture type</label>
        <select id="filter-type" value={matchedCategory} onChange={(event) => setCategory(event.target.value)}>
          <option>All types</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="sr-only" htmlFor="filter-price">Price</label>
        <select id="filter-price" value={price} onChange={(event) => setPrice(event.target.value as (typeof priceBands)[number])}>
          {priceBands.map((band) => <option key={band}>{band}</option>)}
        </select>
        <label className="sr-only" htmlFor="filter-color">Color</label>
        <select id="filter-color" value={activeColor} onChange={(event) => setColor(event.target.value)}>
          <option>Any color</option>
          {colors.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <label className="sr-only" htmlFor="sort-products">Sort products</label>
      <select className="toolbar-select" id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="curated">Sort: curated</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
        <option value="name">Name</option>
      </select>
    </div>
    <p className="collection-footnote">{filtered.length} of {source.length} {source.length === 1 ? "piece" : "pieces"}</p>
    {filtered.length ? <div className="product-grid">{filtered.map((product, index) => <ProductCard product={product} index={index} key={product.id} />)}</div> : <div className="empty-state"><h2>Nothing matches those filters.</h2><p>Widen the price, type, or color, or clear the search.</p><button className="button button-outline" onClick={clear}>Clear filters</button></div>}
    {narrowed && filtered.length > 0 && <button className="button button-outline collection-clear" type="button" onClick={clear}>Clear filters</button>}
  </>;
}
