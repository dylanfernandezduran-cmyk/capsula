/** Wordmark and site strings — swap SITE_NAME when a commercial name is chosen. */
export const SITE_NAME = "ICONIC CLUB";

export const ORDER_ID_PREFIX = "IC";

export const SITE_TAGLINE =
  "Prendas auténticas para un ritmo quieto.";

export const NAV = [
  { href: "/tienda", label: "Tienda" },
  { href: "/pasarela", label: "Lookbook" },
  { href: "/coleccion/iconos", label: "Iconos" },
] as const;

export const NAV_COLLECTIONS = [
  { href: "/coleccion/alo", label: "Alo Yoga" },
  { href: "/coleccion/lululemon", label: "lululemon" },
  { href: "/coleccion/pilates", label: "Pilates" },
  { href: "/coleccion/tennis", label: "Tennis" },
  { href: "/coleccion/gym", label: "Gym" },
  { href: "/coleccion/everyday", label: "Everyday" },
  { href: "/coleccion/edicion", label: "La edición" },
] as const;

/** Official catalog photographs used in navigation and campaign modules. */
export const MEGA_SHOP = [
  { href: "/coleccion/edicion", label: "La edición", img: "scuba-black-1.webp" },
  { href: "/coleccion/iconos", label: "Iconos", img: "define-black-1.webp" },
] as const;

export const MEGA_COLLECTIONS = [
  { href: "/coleccion/alo", label: "Alo Yoga", img: "accolade-crew-vintage-pink-1.webp" },
  { href: "/coleccion/lululemon", label: "lululemon", img: "groove-black-1.webp" },
] as const;

export const SHOP_LINKS = [
  { href: "/tienda", label: "Toda la tienda" },
  { href: "/coleccion/edicion", label: "La edición" },
  { href: "/coleccion/iconos", label: "Iconos" },
  { href: "/coleccion/alo", label: "Alo Yoga" },
  { href: "/coleccion/lululemon", label: "lululemon" },
  { href: "/pasarela", label: "Lookbook" },
] as const;
