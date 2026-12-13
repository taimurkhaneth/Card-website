/** The whole site uses one look: sage, ivory and champagne gold. */
export type Theme = "sage";
export async function currentTheme(): Promise<Theme> {
  return "sage";
}
