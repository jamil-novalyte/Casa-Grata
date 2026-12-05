import { useEffect, useReducer, useRef, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { money, productByShopifyHandle } from "@/data/catalog";
import { useCart } from "@/contexts/CartContext";
import { checkoutModalReducer } from "./checkoutModalState";

export function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { lines, setLineQuantity, removeLine, checkoutUrl } = useCart();
  const [status, dispatch] = useReducer(checkoutModalReducer, "review");
  const completed = status === "complete";
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const items = lines.map((line) => ({ line, product: productByShopifyHandle(line.handle) }));
  const subtotal = items.reduce((sum, item) => sum + item.line.unitPrice * item.line.quantity, 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) { dispatch({ type: "reset" }); setToast(""); }
  }, [open]);

  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  const notify = (message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  };

  const close = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    onClose();
  };

  return <dialog ref={dialogRef} className="checkout-dialog" aria-labelledby="checkout-title" onClose={onClose} onClick={(event) => { if (event.target === dialogRef.current) close(); }}>
    <div className="checkout-modal-head"><div><span className="eyebrow">Casa Grata · Demo only</span><h2 id="checkout-title">{completed ? "Thank you for exploring." : "Your order summary."}</h2></div><button className="icon-button checkout-close" onClick={close} aria-label="Close checkout"><X size={20} /></button></div>
    {toast && <div className="checkout-toast" role="status" aria-live="polite">{toast}</div>}
    {completed ? <div className="checkout-complete"><p>No order was created and no payment information was collected. Your bag has been cleared. No Shopify order was placed.</p><button className="button button-dark" onClick={close}>Return to the store</button></div> : <>
      <p className="checkout-intro">Review and adjust the sample items below. This preview does not request a name, address, or payment details.</p>
      <div className="checkout-lines">{items.length ? items.map(({ line, product }) => {
        const name = product?.name ?? line.title;
        return <div className="checkout-line" key={line.id}><img src={line.image || product?.image || ""} alt={line.imageAlt || name} /><div className="checkout-line-main"><strong>{name}</strong><small>Shopify Collective · {money(line.unitPrice)} each</small><div className="quantity-control"><button aria-label={`Decrease quantity of ${name}`} onClick={() => { void setLineQuantity(line.id, line.quantity - 1); notify(line.quantity === 1 ? `${name} removed from your bag.` : `${name} quantity updated.`); }}><Minus size={12} /></button><span>{line.quantity}</span><button aria-label={`Increase quantity of ${name}`} onClick={() => { void setLineQuantity(line.id, line.quantity + 1); notify(`${name} quantity updated.`); }}><Plus size={12} /></button><button className="remove-link" onClick={() => { void removeLine(line.id); notify(`${name} removed from your bag.`); }}>Remove</button></div></div><strong>{money(line.unitPrice * line.quantity)}</strong></div>;
      }) : <div className="empty-state"><h3>Your bag is empty.</h3><p>Close this window to return to the shop.</p></div>}</div>
      <div className="checkout-totals"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div><span>Freight & delivery</span><span>Not calculated</span></div><div><span>Tax</span><span>Not calculated</span></div><div className="checkout-grand-total"><strong>Total</strong><strong>{money(subtotal)}</strong></div></div>
      <p className="checkout-disclaimer">Prices match the Shopify listings. Completing this step does not place or charge an order.</p>
      <div className="checkout-actions"><button className="button button-outline" onClick={close}>Continue browsing</button>{checkoutUrl ? <a className="button button-dark" href={checkoutUrl}>Check out on Shopify</a> : <button className="button button-dark" type="button" disabled>Check out on Shopify</button>}</div>
    </>}
  </dialog>;
}
