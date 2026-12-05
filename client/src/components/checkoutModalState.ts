export type CheckoutModalStatus = "review" | "complete";
export type CheckoutModalAction = { type: "complete" } | { type: "reset" };

export function checkoutModalReducer(_status: CheckoutModalStatus, action: CheckoutModalAction): CheckoutModalStatus {
  return action.type === "complete" ? "complete" : "review";
}
