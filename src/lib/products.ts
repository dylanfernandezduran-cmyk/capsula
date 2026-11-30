import data from "@/data/products.json";
import type { Gender, Product } from "./types";

export const products = data as Product[];

export function genderOf(product: Product): Gender {
  return product.gender ?? "mujer";
}

export function productsFor(gender: Gender): Product[] {
  return products.filter((p) => genderOf(p) === gender);
}

export function isOnPhoto(product: Pick<Product, "brand">): boolean {
  return product.brand === "On" || product.brand === "Crocs" || product.brand === "Birkenstock";
}


export const byId = new Map(products.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return byId.get(id);
}

export function productsByBrand(brand: string): Product[] {
  const key = brand.toLowerCase();
  return products.filter((p) => p.brand.toLowerCase() === key);
}

export function productsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export const BRANDS = ["Alo Yoga", "lululemon", "Fear of God ESSENTIALS", "UGG", "Gymshark", "On", "Crocs", "Birkenstock"] as const;

export const CATEGORIES: { id: string; label: string }[] = [
  { id: "leggings", label: "Leggings" },
  { id: "pants", label: "Pantalones" },
  { id: "bras", label: "Bras" },
  { id: "tops", label: "Tops" },
  { id: "hoodies", label: "Sudaderas" },
  { id: "jackets", label: "Chaquetas" },
  { id: "shorts", label: "Shorts" },
  { id: "faldas", label: "Faldas" },
  { id: "sets", label: "Conjuntos" },
  { id: "gorras", label: "Gorras" },
  { id: "accesorios", label: "Accesorios" },
  { id: "boots", label: "Botas" },
  { id: "slippers", label: "Pantuflas" },
  { id: "sneakers", label: "Tenis" },
  { id: "zuecos", label: "Zuecos" },
];

/** Original six styles kept first in the inventory and priced at $1,500. */
export const ORIGINAL_SIX = [
  "scuba-funnel",
  "define-jacket",
  "groove-flare",
  "swiftly-ss",
  "accolade-crew",
  "origin-track",
] as const;

/**
 * Iconos — a curatorial staple list, not a sales ranking.
 * The original six, plus a handful of widely recognized studio / everyday pieces
 * already in the official-photo inventory.
 */
/** Preferred color shown on the Iconos rail / collection (black for the Accolade pullovers). */
export const ICONOS_COLOR: Record<string, string> = {
  "accolade-crew": "Negro",
  "accolade-1-4-zip-pullover": "Black",
};

export const ICONOS_IDS = [
  "accolade-crew",
  "define-jacket",
  "groove-flare",
  "accolade-1-4-zip-pullover",
  "scuba-funnel",
  "swiftly-ss",
  "origin-track",
  "align-pant-25",
  "energy-bra",
  "everywhere-belt-bag",
  "accolade-hoodie",
  "off-duty-cap",
  "wunder-train-25",
  "airlift-intrigue-bra",
] as const;

export function iconos(): Product[] {
  return ICONOS_IDS.map((id) => byId.get(id)).filter(Boolean) as Product[];
}

/**
 * La edición — merchandising of styles added after the original six.
 * Not a "new arrivals" list; we do not have launch dates.
 */
export function laEdicion(): Product[] {
  const skip = new Set<string>(ORIGINAL_SIX);
  return products.filter((p) => !skip.has(p.id));
}

export const uniqueColors = Array.from(
  new Map(
    products.flatMap((p) => p.colors.map((c) => [c.n.toLowerCase(), c.n] as const)),
  ).values(),
).sort((a, b) => a.localeCompare(b, "es"));

export function colorFamily(name: string): string {
  const n = name.toLowerCase();
  if (/(negro|black|coal|anthracite|espresso|java|deep gravel)/.test(n)) return "Negros";
  if (/(blanco|white|ivory|oat|frosted|pearl|sand|dune|gravel|heather|grey|gray)/.test(n))
    return "Claros";
  if (/(rosa|pink|rose|ombr|mauve|plum|magenta)/.test(n)) return "Rosas";
  if (/(azul|blue|navy|azure|moonshadow|california)/.test(n)) return "Azules";
  if (/(verde|green|olive|olivo|sage|bamboo|dune grass|camo|clover|oregano)/.test(n)) return "Verdes";
  if (/(rojo|red|mahogany|brown|chestnut|hickory|caribou)/.test(n)) return "Cálidos";
  return "Otros";
}

export const COLOR_FAMILIES = ["Negros", "Claros", "Rosas", "Azules", "Verdes", "Cálidos", "Otros"] as const;
