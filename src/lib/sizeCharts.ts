import type { Product } from "./types";
import { isUnitalla } from "./format";

export type ApparelRow = { label: string; values: string[] };

export type ApparelChart = {
  kind: "apparel";
  sizes: string[];
  rows: ApparelRow[];
  note: string;
  sourceUrl: string;
  sourceLabel: string;
  footnotes?: string[];
};

export type FootwearChart = {
  kind: "footwear";
  columns: string[];
  rows: string[][];
  note: string;
  sourceUrl: string;
  sourceLabel: string;
  footnotes?: string[];
};

export type UnitallaChart = {
  kind: "unitalla";
  note: string;
};

export type SizeChart = ApparelChart | FootwearChart | UnitallaChart;

const ALPHA = ["XS", "S", "M", "L", "XL"] as const;

function inToCm(inches: number): string {
  const cm = Math.round(inches * 2.54 * 10) / 10;
  return Number.isInteger(cm) ? String(cm) : cm.toFixed(1);
}

function fogCell(inches: number): string {
  return `${inToCm(inches)} (${inches}″)`;
}

const ALO_SOURCE = "https://aloyoga.co.id/pages/size-guide";
const ALO_NOTE =
  "Medidas oficiales de Alo (guía regional en cm). Son medidas corporales, no de la prenda.";

const LULU_SOURCE = "https://www.lululemon.com.au/en-au/help/size-guide";
const LULU_NOTE =
  "Medidas oficiales de lululemon en cm. La equivalencia XS–XL sigue la guía oficial de EE. UU. (XS = 4, S = 6, M = 8, L = 10, XL = 12–14).";

const FOG_SOURCE = "https://fearofgod.com/pages/womens-essentials-fit-guide";
const FOG_NOTE =
  "Medidas oficiales de Women’s ESSENTIALS. La guía de la marca está en pulgadas; aquí se expresan también en cm (1 in = 2.54 cm).";

const GS_SOURCE = "https://support.gymshark.com/en/articles/11204065-women-s-size-guide";
const GS_NOTE =
  "Medidas oficiales de Gymshark en cm. La entrepierna oficial es la misma en XS–XL.";

const UGG_SOURCE = "https://br.ugg.com/guia-de-tamanhos";
const UGG_NOTE =
  "Medidas oficiales de UGG: talla MX según el largo del pie en cm, con la equivalencia oficial en talla US.";

const ON_SOURCE = "https://cyclon.on.com/en-gb/pages/size-chart-shoes";
const ON_NOTE =
  "Medidas oficiales de On. La columna cm corresponde a la talla JP de la marca, que On indica en centímetros.";

const ALO_TOPS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Busto (cm)", values: ["81–86", "86–91", "91–96", "96–101", "101–108"] },
    { label: "Bajo busto (cm)", values: ["68.5–71", "71–73.5", "76–80", "81.5–85", "86.5–91.5"] },
    { label: "Cintura (cm)", values: ["63.5–67", "69–72.5", "74–77.5", "80–85", "86–93"] },
    { label: "Cadera (cm)", values: ["87.5–91.5", "92.5–96.5", "98–101.5", "103–108", "109–115.5"] },
  ],
  note: ALO_NOTE,
  sourceUrl: ALO_SOURCE,
  sourceLabel: "Guía oficial de Alo",
};

const ALO_BOTTOMS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Cintura (cm)", values: ["63.5–67", "69–72.5", "74–77.5", "79–85", "86–93"] },
    { label: "Cadera (cm)", values: ["88–91.5", "93–96.5", "98–101", "103–108", "109–115.5"] },
  ],
  note: ALO_NOTE,
  sourceUrl: ALO_SOURCE,
  sourceLabel: "Guía oficial de Alo",
  footnotes: [
    "Largo oficial de entrepierna (no varía por talla XS–XL): full 71–74 cm · 7/8 61–64 cm · capri 53–55 cm.",
  ],
};

const ALO_BRAS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Busto (cm)", values: ["81–86", "86–91", "91–96", "96–101", "101–108"] },
    { label: "Bajo busto (cm)", values: ["68.5–71", "71–73.5", "76–80", "81.5–85", "86.5–91.5"] },
  ],
  note: ALO_NOTE,
  sourceUrl: ALO_SOURCE,
  sourceLabel: "Guía oficial de Alo",
};

const LULU_TOPS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Pecho (cm)", values: ["78.7–81.3", "83.8–86.4", "88.9–91.4", "94–97.8", "101.6–106.7"] },
  ],
  note: LULU_NOTE,
  sourceUrl: LULU_SOURCE,
  sourceLabel: "Guía oficial de lululemon",
  footnotes: ["XL cubre las tallas oficiales 12 y 14."],
};

const LULU_BOTTOMS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Cintura (cm)", values: ["61–63.5", "66–68.6", "71.1–73.7", "76.2–80", "83.8–88.9"] },
    { label: "Cadera (cm)", values: ["86.4–88.9", "91.4–94", "96.5–99.1", "101.6–105.4", "109.2–114.3"] },
  ],
  note: LULU_NOTE,
  sourceUrl: LULU_SOURCE,
  sourceLabel: "Guía oficial de lululemon",
  footnotes: [
    "XL cubre las tallas oficiales 12 (cintura 83.8 cm, cadera 109.2 cm) y 14 (cintura 88.9 cm, cadera 114.3 cm).",
  ],
};

const LULU_BRAS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Bajo busto (cm)", values: ["66–70.5", "70.5–74.3", "74.3–76.2", "76.2–83.2", "83.2–88.9"] },
  ],
  note: "Medidas oficiales de lululemon en cm para el bajo busto. La equivalencia alpha sigue la guía oficial de sujetadores (XS = 6, S = 8, M = 10, L = 12, XL = 14).",
  sourceUrl: LULU_SOURCE,
  sourceLabel: "Guía oficial de lululemon",
};

const FOG_BODY: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Busto (cm)", values: [fogCell(32), fogCell(34), fogCell(36), fogCell(38), fogCell(40)] },
    { label: "Cintura (cm)", values: [fogCell(24), fogCell(26), fogCell(28), fogCell(30), fogCell(32)] },
    { label: "Cadera (cm)", values: [fogCell(34), fogCell(36), fogCell(38), fogCell(40), fogCell(42)] },
  ],
  note: FOG_NOTE,
  sourceUrl: FOG_SOURCE,
  sourceLabel: "Guía oficial de ESSENTIALS",
};

const GS_TOPS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Pecho (cm)", values: ["85", "90", "95", "100", "105"] },
    { label: "Cintura (cm)", values: ["66", "71", "76", "81", "86"] },
    { label: "Cadera (cm)", values: ["95", "100", "105", "110", "115"] },
  ],
  note: GS_NOTE,
  sourceUrl: GS_SOURCE,
  sourceLabel: "Guía oficial de Gymshark",
};

const GS_BOTTOMS: ApparelChart = {
  kind: "apparel",
  sizes: [...ALPHA],
  rows: [
    { label: "Cintura (cm)", values: ["66", "71", "76", "81", "86"] },
    { label: "Cadera (cm)", values: ["95", "100", "105", "110", "115"] },
  ],
  note: GS_NOTE,
  sourceUrl: GS_SOURCE,
  sourceLabel: "Guía oficial de Gymshark",
  footnotes: [
    "Entrepierna oficial (igual en XS–XL): short 72.5 cm · regular 77.75 cm · tall 82.5 cm.",
  ],
};

const UGG_CHART: FootwearChart = {
  kind: "footwear",
  columns: ["Talla MX", "US", "Largo (cm)"],
  rows: [
    ["22", "5", "22"],
    ["22.5", "5.5", "22.5"],
    ["23", "6", "23"],
    ["23.5", "6.5", "23.5"],
    ["24", "7", "24"],
    ["24.5", "7.5", "24.5"],
    ["25", "8", "25"],
    ["25.5", "8.5", "25.5"],
    ["26", "9", "26"],
    ["26.5", "9.5", "26.5"],
    ["27", "10", "27"],
    ["27.5", "10.5", "27.5"],
    ["28", "11", "28"],
    ["28.5", "11.5", "28.5"],
    ["29", "12", "29"],
  ],
  note: UGG_NOTE,
  sourceUrl: UGG_SOURCE,
  sourceLabel: "Guía oficial de UGG",
  footnotes: [
    "La talla 28.5 (US 11.5) figura en la tabla oficial de UGG Europa; la guía de Brasil omite ese medio punto.",
  ],
};

const ON_CHART: FootwearChart = {
  kind: "footwear",
  columns: ["US", "cm (JP)"],
  rows: [
    ["5", "22"],
    ["5.5", "22.5"],
    ["6", "23"],
    ["6.5", "23.5"],
    ["7", "24"],
    ["7.5", "24.5"],
    ["8", "25"],
    ["8.5", "25.5"],
    ["9", "26"],
    ["9.5", "26.5"],
    ["10", "27"],
  ],
  note: ON_NOTE,
  sourceUrl: ON_SOURCE,
  sourceLabel: "Guía oficial de On",
  footnotes: [
    "La tabla oficial consultada lista US, UK, EU, JP y BR; no publica una columna MX aparte.",
  ],
};


const CROCS_SOURCE = "https://www.crocs.com/size-chart.html";
const CROCS_NOTE =
  "Medidas oficiales de Crocs (heel-to-toe). La marca no publica una columna MX; la talla MX sigue el largo oficial en cm. Crocs solo vende tallas enteras.";

const BIRK_SOURCE = "https://www.birkenstock.com/on/demandware.store/Sites-EU-Site/en_GB/FitGuide-SizeChart";
const BIRK_NOTE =
  "Medidas oficiales de Birkenstock: largo del pie en mm (aquí en cm) y equivalencia oficial US. No hay tallas intermedias en 23.5 ni 25.5 cm; la talla MX sigue la longitud de referencia oficial en cm.";

const CROCS_CHART: FootwearChart = {
  kind: "footwear",
  columns: ["Talla MX", "US Mujer", "US Hombre", "EU", "Largo (cm)"],
  rows: [
    ["22", "6", "4", "36-37", "22"],
    ["23", "7", "5", "37-38", "23"],
    ["24", "8", "6", "38-39", "24"],
    ["25", "9", "7", "39-40", "25"],
    ["26", "10", "8", "41-42", "26"],
    ["27", "11", "9", "42-43", "27"],
  ],
  note: CROCS_NOTE,
  sourceUrl: CROCS_SOURCE,
  sourceLabel: "Guía oficial de Crocs",
  footnotes: [
    "Datos de la tabla oficial de Crocs (US). La talla MX se alinea con la columna oficial de cm.",
  ],
};

const BIRK_CHART: FootwearChart = {
  kind: "footwear",
  columns: ["Talla MX", "EU", "US Mujer", "Largo (cm)"],
  rows: [
    ["22.5", "35", "4–4.5", "22.1–22.5"],
    ["23", "36", "5–5.5", "22.6–23.0"],
    ["24", "37", "6–6.5", "23.1–24.0"],
    ["24.5", "38", "7–7.5", "24.1–24.5"],
    ["25", "39", "8–8.5", "24.6–25.0"],
    ["26", "40", "9–9.5", "25.1–26.0"],
    ["26.5", "41", "10–10.5", "26.1–26.5"],
    ["27", "42", "11–11.5", "26.6–27.0"],
    ["28", "43", "12–12.5", "27.1–28.0"],
  ],
  note: BIRK_NOTE,
  sourceUrl: BIRK_SOURCE,
  sourceLabel: "Guía oficial de Birkenstock",
  footnotes: [
    "El largo oficial es el intervalo en mm de la guía de la marca, expresado en cm. La equivalencia US proviene de la guía oficial de Birkenstock en Estados Unidos.",
    "La guía oficial indica que el ancho Narrow suele corresponder a la mayoría de los pies de mujer.",
  ],
};

type Family = "tops" | "bottoms" | "bras" | "sets" | "footwear" | "unitalla";

function familyOf(category: string): Family {
  if (isUnitalla(category)) return "unitalla";
  if (category === "boots" || category === "slippers" || category === "sneakers" || category === "zuecos") return "footwear";
  if (category === "bras") return "bras";
  if (category === "sets") return "sets";
  if (
    category === "leggings" ||
    category === "pants" ||
    category === "shorts" ||
    category === "faldas"
  ) {
    return "bottoms";
  }
  return "tops";
}

export function chartsFor(product: Product): SizeChart[] {
  const family = familyOf(product.category);
  if (family === "unitalla") {
    return [{ kind: "unitalla", note: "Unitalla. Este accesorio no tiene tabla de medidas por talla." }];
  }

  if (family === "footwear") {
    if (product.brand === "UGG") return [UGG_CHART];
    if (product.brand === "On") return [ON_CHART];
    if (product.brand === "Crocs") return [CROCS_CHART];
    if (product.brand === "Birkenstock") return [BIRK_CHART];
    return [];
  }

  if (product.brand === "Alo Yoga") {
    if (family === "bras") return [ALO_BRAS];
    if (family === "bottoms") return [ALO_BOTTOMS];
    if (family === "sets") return [ALO_TOPS, ALO_BOTTOMS];
    return [ALO_TOPS];
  }

  if (product.brand === "lululemon") {
    if (family === "bras") return [LULU_BRAS];
    if (family === "bottoms") return [LULU_BOTTOMS];
    if (family === "sets") return [LULU_TOPS, LULU_BOTTOMS];
    return [LULU_TOPS];
  }

  if (product.brand === "Fear of God ESSENTIALS") {
    return [FOG_BODY];
  }

  if (product.brand === "Gymshark") {
    if (family === "bottoms") return [GS_BOTTOMS];
    if (family === "sets") return [GS_TOPS, GS_BOTTOMS];
    return [GS_TOPS];
  }

  return [];
}
