export type Theme = "light" | "dark";

export function resolveTheme(stored: string | null, fallback: Theme): Theme {
  return stored === "light" || stored === "dark" ? stored : fallback;
}

export function toggleThemeValue(theme: Theme): Theme {
  return theme === "light" ? "dark" : "light";
}
