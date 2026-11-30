/**
 * Copy src/data/products.json to public/data/products.json and fill
 * safe defaults so a CMS save still builds.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcPath = resolve(root, "src/data/products.json");
const pubPath = resolve(root, "public/data/products.json");

const LABELS = {
  leggings: "Leggings",
  pants: "Pantalones",
  bras: "Bras",
  tops: "Tops",
  hoodies: "Sudaderas",
  jackets: "Chaquetas",
  shorts: "Shorts",
  faldas: "Faldas",
  sets: "Conjuntos",
  gorras: "Gorras",
  accesorios: "Accesorios",
  boots: "Botas",
  slippers: "Pantuflas",
  sneakers: "Tenis",
};

function fileName(value) {
  let s = String(value ?? "").trim();
  if (!s) return "";
  s = s.replace(/^https?:\/\/[^/]+/i, "");
  s = s.replace(/^\/(?:iconic-club\/)?images\//, "").replace(/^images\//, "");
  s = s.replace(/^\/+/, "");
  const slash = s.lastIndexOf("/");
  if (slash !== -1) s = s.slice(slash + 1);
  return s;
}



const examples = {
  "x.webp": "x.webp",
  "/images/x.webp": "x.webp",
  "images/x.webp": "x.webp",
  "/iconic-club/images/x.webp": "x.webp",
  "https://iconic-club.github.io/images/x.webp": "x.webp",
};
for (const [input, expected] of Object.entries(examples)) {
  const got = fileName(input);
  if (got !== expected) {
    throw new Error(`fileName(${JSON.stringify(input)}) => ${JSON.stringify(got)}, expected ${JSON.stringify(expected)}`);
  }
}

const products = JSON.parse(readFileSync(srcPath, "utf8"));
if (!Array.isArray(products)) {
  throw new Error("src/data/products.json must be an array of products");
}

for (const p of products) {
  if (!p.gender) p.gender = "mujer";
  if (!p.categoryLabel && LABELS[p.category]) p.categoryLabel = LABELS[p.category];
  if (!Array.isArray(p.colors)) p.colors = [];
  for (const c of p.colors) {
    c.imgs = (c.imgs ?? []).map(fileName).filter(Boolean);
  }
}

mkdirSync(dirname(pubPath), { recursive: true });
const text = `${JSON.stringify(products, null, 2)}\n`;
writeFileSync(pubPath, text);
console.log(`sync-catalog: ${products.length} products -> public/data/products.json`);
