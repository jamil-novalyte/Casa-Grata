import { describe, expect, it } from "vitest";
import { resolveTheme, toggleThemeValue } from "./themeState";

describe("theme selection", () => {
  it("restores a valid saved light or dark preference", () => {
    expect(resolveTheme("dark", "light")).toBe("dark");
    expect(resolveTheme("light", "dark")).toBe("light");
  });
  it("uses the default for missing or invalid saved values", () => {
    expect(resolveTheme(null, "light")).toBe("light");
    expect(resolveTheme("sepia", "dark")).toBe("dark");
  });
  it("toggles between light and dark", () => {
    expect(toggleThemeValue("light")).toBe("dark");
    expect(toggleThemeValue("dark")).toBe("light");
  });
});
