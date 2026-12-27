export type PortfolioTheme = "light" | "dark";

/** The site is light only. Components still read the theme from here. */
export function useTheme(): { theme: PortfolioTheme; isDark: boolean } {
  return { theme: "light", isDark: false };
}
