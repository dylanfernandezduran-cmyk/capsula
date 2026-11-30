export function money(n: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
}

export const UGG_MX_SIZES = [
  "22", "22.5", "23", "23.5", "24", "24.5", "25", "25.5",
  "26", "26.5", "27", "27.5", "28", "28.5", "29",
] as const;

export const CROCS_MX_SIZES = [
  "22", "23", "24", "25", "26", "27",
] as const;

/** Official Birkenstock reference lengths in cm (the brand does not sell half sizes at 23.5 or 25.5). */
export const BIRKENSTOCK_MX_SIZES = [
  "22.5", "23", "24", "24.5", "25", "26", "26.5", "27", "28",
] as const;

export const US_FOOTWEAR_SIZES = ["US 5", "US 6", "US 7", "US 8", "US 9", "US 10"] as const;

export function sizesFor(category: string, brand?: string): string[] {
  if (category === "gorras" || category === "accesorios") return ["Unitalla"];
  if (brand === "UGG") return [...UGG_MX_SIZES];
  if (brand === "Crocs") return [...CROCS_MX_SIZES];
  if (brand === "Birkenstock") return [...BIRKENSTOCK_MX_SIZES];
  if (category === "boots" || category === "slippers" || category === "sneakers" || category === "zuecos") {
    return [...US_FOOTWEAR_SIZES];
  }
  return ["XS", "S", "M", "L", "XL"];
}

export function sizesForProduct(product: { category: string; brand?: string; sizes?: string[] }): string[] {
  if (product.sizes && product.sizes.length > 0) return product.sizes;
  return sizesFor(product.category, product.brand);
}

export function sizeHeading(category: string, brand?: string): string {
  return isMxFootwear("", brand) ? "Talla MX" : "Talla";
}

export function isUnitalla(category: string): boolean {
  return category === "gorras" || category === "accesorios";
}

export function isMxFootwear(category: string, brand?: string): boolean {
  return brand === "UGG" || brand === "Crocs" || brand === "Birkenstock";
}

export function isUsFootwear(category: string, brand?: string): boolean {
  if (brand === "UGG" || brand === "Crocs" || brand === "Birkenstock") return false;
  return category === "boots" || category === "slippers" || category === "sneakers";
}
