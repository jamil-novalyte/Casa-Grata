import type { Product } from "@/data/catalog";
import { supplierName } from "@/data/catalog";
import type { RoomSummary } from "@/contexts/CartContext";

export type QuickSuggestion = {
  kind: "room" | "category" | "query";
  label: string;
  href: string;
  count?: number;
};

export type SearchResults = {
  products: Product[];
  totalProductMatches: number;
  suggestions: QuickSuggestion[];
};

export const featuredQueries = [
  "Boucle sofa",
  "Bedroom set",
  "Walnut",
  "Floor lamp",
  "Wool rug",
  "Dining table",
  "Marble",
  "Accent chair",
];

function scoreProduct(product: Product, tokens: string[], fullQuery: string): number {
  const name = product.name.toLowerCase();
  const category = product.category.toLowerCase();
  const room = product.room.toLowerCase();
  const materials = product.materials.toLowerCase();
  const color = product.color.toLowerCase();
  const maker = supplierName(product).toLowerCase();
  const tags = product.tags.join(" ").toLowerCase();
  const summary = product.summary.toLowerCase();
  const haystack = `${name} ${category} ${room} ${materials} ${color} ${maker} ${tags} ${summary}`;

  // Every typed token must match somewhere in the product's searchable text
  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;
  }

  let score = 0;
  if (name.startsWith(fullQuery)) score += 120;
  else if (name.includes(fullQuery)) score += 80;
  if (category.startsWith(fullQuery)) score += 60;
  if (room.startsWith(fullQuery)) score += 50;
  if (color.startsWith(fullQuery)) score += 40;
  if (materials.includes(fullQuery)) score += 35;
  if (maker.includes(fullQuery)) score += 30;

  for (const token of tokens) {
    if (name.includes(token)) score += 25;
    if (category.includes(token)) score += 18;
    if (room.includes(token)) score += 15;
    if (materials.includes(token) || color.includes(token)) score += 12;
    if (tags.includes(token) || summary.includes(token)) score += 8;
  }

  return score;
}

export function getSearchSuggestions(
  query: string,
  products: Product[],
  rooms: RoomSummary[],
  limit = 6,
): SearchResults {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    const activeRooms: QuickSuggestion[] = rooms
      .filter((r) => r.products.length > 0)
      .map((r) => ({
        kind: "room",
        label: r.name,
        href: `/rooms/${r.slug}`,
        count: r.products.length,
      }));
    return {
      products: products.slice(0, 4),
      totalProductMatches: products.length,
      suggestions: activeRooms,
    };
  }

  const tokens = clean.split(/\s+/).filter(Boolean);
  const scored = products
    .map((product) => ({ product, score: scoreProduct(product, tokens, clean) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name));

  const suggestions: QuickSuggestion[] = [];

  // Matching rooms
  for (const room of rooms) {
    if (room.products.length === 0) continue;
    if (room.name.toLowerCase().includes(clean) || tokens.some((t) => room.name.toLowerCase().includes(t))) {
      suggestions.push({
        kind: "room",
        label: room.name,
        href: `/rooms/${room.slug}`,
        count: room.products.length,
      });
    }
  }

  // Matching categories
  const categoryCounts = new Map<string, number>();
  for (const p of products) {
    categoryCounts.set(p.category, (categoryCounts.get(p.category) ?? 0) + 1);
  }
  for (const [category, count] of categoryCounts.entries()) {
    if (category.toLowerCase().includes(clean) || tokens.some((t) => category.toLowerCase().includes(t))) {
      suggestions.push({
        kind: "category",
        label: category,
        href: `/shop?category=${encodeURIComponent(category)}`,
        count,
      });
    }
  }

  // Matching materials/colors as quick query refinements
  const termCounts = new Map<string, number>();
  for (const { product } of scored) {
    if (product.color && product.color.toLowerCase().includes(clean)) {
      termCounts.set(product.color, (termCounts.get(product.color) ?? 0) + 1);
    }
  }
  for (const [term, count] of termCounts.entries()) {
    suggestions.push({
      kind: "query",
      label: `${term} pieces`,
      href: `/shop?q=${encodeURIComponent(term)}`,
      count,
    });
  }

  return {
    products: scored.slice(0, limit).map((entry) => entry.product),
    totalProductMatches: scored.length,
    suggestions: suggestions.slice(0, 6),
  };
}
