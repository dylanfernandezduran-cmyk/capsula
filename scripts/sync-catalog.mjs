/**
 * Build the site catalog from src/content/products/*.json (one file per
 * product, edited in Pages CMS). Writes src/data/products.json and
 * public/data/products.json in the original array order. The `order` field
 * is only used for sorting and is not included in the site output.
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const collectionDir = resolve(root, "src/content/products");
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
  zuecos: "Zuecos",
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

const files = readdirSync(collectionDir)
  .filter((name) => name.endsWith(".json") && !name.startsWith("."));
if (files.length === 0) {
  throw new Error(`No product files found in ${collectionDir}`);
}

const loaded = [];
const seen = new Map();

for (const name of files) {
  const path = resolve(collectionDir, name);
  let raw;
  try {
    raw = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`Invalid JSON in ${path}: ${error.message}`);
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error(`${path} must be a product object`);
  }

  const id = String(raw.id ?? name.replace(/\.json$/i, "")).trim();
  if (!id) throw new Error(`${path} is missing an id`);
  if (seen.has(id)) {
    throw new Error(`Duplicate product id "${id}" in ${name} and ${seen.get(id)}`);
  }
  seen.set(id, name);

  const order = Number.isFinite(Number(raw.order)) ? Number(raw.order) : Number.POSITIVE_INFINITY;
  const product = { ...raw, id };
  delete product.order;

  if (!product.gender) product.gender = "mujer";
  if (!product.categoryLabel && LABELS[product.category]) {
    product.categoryLabel = LABELS[product.category];
  }
  if (!Array.isArray(product.colors)) product.colors = [];
  for (const color of product.colors) {
    color.imgs = (color.imgs ?? []).map(fileName).filter(Boolean);
  }

  loaded.push({ order, id, name, product });
}

loaded.sort((a, b) => {
  if (a.order !== b.order) return a.order - b.order;
  return a.id.localeCompare(b.id);
});

const products = loaded.map((item) => item.product);
const text = `${JSON.stringify(products, null, 2)}\n`;

mkdirSync(dirname(srcPath), { recursive: true });
mkdirSync(dirname(pubPath), { recursive: true });
writeFileSync(srcPath, text);
writeFileSync(pubPath, text);
console.log(`sync-catalog: ${products.length} products from src/content/products -> src/data/products.json and public/data/products.json`);
