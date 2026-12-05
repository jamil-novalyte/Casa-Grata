import { describe, expect, it } from "vitest";
import { checkoutModalReducer } from "./checkoutModalState";

describe("checkout modal state", () => {
  it("starts in review and changes to completed after demo checkout", () => {
    expect(checkoutModalReducer("review", { type: "complete" })).toBe("complete");
  });
  it("resets to review when the modal closes or is reopened", () => {
    expect(checkoutModalReducer("complete", { type: "reset" })).toBe("review");
  });
});
