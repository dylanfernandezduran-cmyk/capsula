/**
 * Shop the Look — curatorial looks built only from official product photographs
 * already in the inventory. Pins point only at products we can identify in the
 * photo and that exist in products.json. Other garments visible in a campaign
 * shot are left unpinned when they are not in this lookbook (for example the
 * pink tennis skirt in the Accolade photograph is not our Match Point skirt,
 * which we only carry in Black and White).
 *
 * These are not a runway show and not official brand lookbooks.
 */
export type LookPin = {
  productId: string;
  color: string;
  /** Position as a percentage of the look photograph (origin top-left). */
  x: number;
  y: number;
};

export type Look = {
  id: string;
  code: string;
  name: string;
  dek: string;
  image: string;
  pins: LookPin[];
};

export const LOOKS: Look[] = [
  {
    id: "funnel",
    code: "01",
    name: "Funnel",
    dek: "Scuba oversized, cuello funnel.",
    image: "scuba-black-1.webp",
    pins: [{ productId: "scuba-funnel", color: "Negro", x: 50, y: 48 }],
  },
  {
    id: "define",
    code: "02",
    name: "Define",
    dek: "Chaqueta de línea precisa.",
    image: "define-black-1.webp",
    pins: [{ productId: "define-jacket", color: "Negro", x: 50, y: 50 }],
  },
  {
    id: "accolade",
    code: "03",
    name: "Accolade",
    dek: "Crew Vintage Pink, fotografía oficial de Alo.",
    image: "accolade-crew-vintage-pink-1.webp",
    pins: [{ productId: "accolade-crew", color: "Vintage Pink", x: 48, y: 40 }],
  },
  {
    id: "energy",
    code: "04",
    name: "Energy",
    dek: "Soporte medio, tono olivo.",
    image: "energy-bra--c0--1.webp",
    pins: [{ productId: "energy-bra", color: "Verde olivo", x: 50, y: 40 }],
  },
  {
    id: "groove",
    code: "05",
    name: "Groove",
    dek: "Flare de estudio.",
    image: "groove-black-1.webp",
    pins: [{ productId: "groove-flare", color: "Negro", x: 48, y: 48 }],
  },
  {
    id: "swiftly",
    code: "06",
    name: "Swiftly",
    dek: "Tech short-sleeve, ombré rosa.",
    image: "swiftly-ombre-1.webp",
    pins: [{ productId: "swiftly-ss", color: "Ombré rosa", x: 50, y: 46 }],
  },
];
