/** Public asset prefix for static export under GitHub Pages. */
export const BASE_PATH = "/brantautoking-demo";

export function asset(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}
