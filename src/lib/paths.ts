export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/iconic-club";

/** Prefix a public asset or in-app href with the GitHub Pages basePath. */
export function asset(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

export function href(path: string): string {
  return asset(path);
}
