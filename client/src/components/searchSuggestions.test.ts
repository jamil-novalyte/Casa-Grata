import { describe, expect, it } from "vitest";
import { products, rooms } from "@/data/catalog";
import { getSearchSuggestions } from "./searchSuggestions";

describe("predictive search suggestions", () => {
  it("ranks direct name and material matches first as the user types", () => {
    const res = getSearchSuggestions("walnut", products, rooms);
    expect(res.totalProductMatches).toBeGreaterThan(0);
    expect(res.products.every((p) => `${p.name} ${p.materials} ${p.color} ${p.summary} ${p.tags.join(" ")}`.toLowerCase().includes("walnut"))).toBe(true);
  });

  it("matches multi-word queries across category and color", () => {
    const res = getSearchSuggestions("cream boucle", products, rooms);
    expect(res.products[0]?.slug).toBe("cream-boucle-curved-sofa");
  });

  it("returns matching room and category shortcuts alongside product matches", () => {
    const res = getSearchSuggestions("bed", products, rooms);
    expect(res.suggestions.some((s) => s.kind === "room" && s.label === "Bedroom")).toBe(true);
    expect(res.suggestions.some((s) => s.kind === "category" && s.label === "Beds")).toBe(true);
  });

  it("returns active rooms and featured items when query is empty", () => {
    const res = getSearchSuggestions("", products, rooms);
    expect(res.suggestions.length).toBeGreaterThan(0);
    expect(res.products.length).toBe(4);
  });
});
