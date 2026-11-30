export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a public asset or in-app href with the GitHub Pages basePath. */
export function asset(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${p}`;
}

export function href(path: string): string {
  return asset(path);
}

/** Filename or /images/filename from the CMS; always serve from /images. */
export function productImage(file: string | undefined): string {
  let name = (file ?? "").trim();
  name = name.replace(/^https?:\/\/[^/]+/i, "");
  name = name.replace(/^\/(?:iconic-club\/)?images\//, "").replace(/^images\//, "");
  name = name.replace(/^\/+/, "");
  const slash = name.lastIndexOf("/");
  if (slash !== -1) name = name.slice(slash + 1);
  if (!name) return "";
  return asset(`/images/${name}`);
}
