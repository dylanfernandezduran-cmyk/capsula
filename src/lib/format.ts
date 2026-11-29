export function money(n: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
}

export function sizesFor(category: string): string[] {
  if (category === "gorras" || category === "accesorios") return ["Unitalla"];
  return ["XS", "S", "M", "L", "XL"];
}

export function isUnitalla(category: string): boolean {
  return category === "gorras" || category === "accesorios";
}
