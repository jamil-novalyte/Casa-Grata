import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";

const CompareContext = createContext<{ slugs: string[]; products: Product[]; toggle: (slug: string) => void; clear: () => void } | null>(null);
const MAX_COMPARE = 4;

export function CompareProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const { findProduct } = useCart();
  const value = useMemo(() => ({
    slugs,
    products: slugs
      .map((slug) => findProduct(slug) ?? getProduct(slug))
      .filter((product): product is Product => Boolean(product)),
    toggle: (slug: string) => setSlugs((current) => current.includes(slug) ? current.filter((item) => item !== slug) : current.length < MAX_COMPARE ? [...current, slug] : current),
    clear: () => setSlugs([]),
  }), [findProduct, slugs]);
  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) throw new Error("useCompare must be used inside CompareProvider");
  return context;
}
