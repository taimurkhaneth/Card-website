import { cookies } from "next/headers";

export type Theme = "royale" | "classic";
export const THEMES: Theme[] = ["royale", "classic"];
export const THEME_COOKIE = "nr_theme";
/** The theme the public site shows unless a visitor has picked one with ?theme=. */
export const DEFAULT_THEME: Theme = "royale";

export async function currentTheme(): Promise<Theme> {
  const v = (await cookies()).get(THEME_COOKIE)?.value;
  return v === "classic" || v === "royale" ? v : DEFAULT_THEME;
}
