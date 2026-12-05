import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { money, supplierName, type Product } from "@/data/catalog";
import { useCompare } from "@/contexts/CompareContext";

const fields: { label: string; value: (product: Product) => string }[] = [
  { label: "Price", value: (p) => money(p.price) },
  { label: "Maker", value: (p) => supplierName(p) },
  { label: "Category", value: (p) => p.category },
  { label: "Room", value: (p) => p.room },
  { label: "Dimensions", value: (p) => p.dimensions },
  { label: "Materials", value: (p) => p.materials },
  { label: "Color", value: (p) => p.color },
  { label: "Care", value: (p) => p.care },
  { label: "Delivery", value: (p) => p.delivery },
  { label: "Returns", value: (p) => p.returns },
  { label: "Warranty", value: (p) => p.warranty },
];

export function CompareDock() {
  const { products: selected, toggle, clear } = useCompare();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  if (!selected.length) return null;
  return <>
    <aside className="compare-dock" aria-label="Product comparison tray"><span>{selected.length} of 4 products selected</span><button className="button button-dark" onClick={() => setOpen(true)}>Compare products</button><button className="compare-clear" onClick={clear}>Clear all</button></aside>
    <dialog ref={dialogRef} className="compare-dialog" aria-labelledby="compare-title" onClose={() => setOpen(false)}>
      <div className="compare-modal-head"><div><span className="eyebrow">Casa Grata · product comparison</span><h2 id="compare-title">Compare the details.</h2><p>Side-by-side specifications across your selected pieces.</p></div><button className="icon-button" onClick={() => setOpen(false)} aria-label="Close comparison"><X size={20} /></button></div>
      <div className="compare-scroll"><table className="compare-table"><thead><tr><th scope="col">Specification</th>{selected.map((product) => <th scope="col" key={product.slug}><div className="compare-product-head"><img src={product.image} alt={product.imageAlt} /><strong>{product.name}</strong><button onClick={() => toggle(product.slug)} aria-label={`Remove ${product.name} from comparison`}>Remove</button></div></th>)}</tr></thead><tbody>{fields.map(({ label, value }) => <tr key={label}><th scope="row">{label}</th>{selected.map((product) => <td key={product.slug}>{value(product)}</td>)}</tr>)}</tbody></table></div>
      <p className="compare-disclaimer">Live pricing and availability are synced from Casa Grata’s Shopify storefront and confirmed at checkout.</p>
    </dialog>
  </>;
}
