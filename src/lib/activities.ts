/**
 * Activity merchandising — curatorial, one primary activity per product.
 *
 * Priority when more than one rule could apply: tennis > pilates > gym > everyday.
 *
 * Tennis
 *   Name or category signals a court piece: "Match Point", visor, faldas / tennis skirt.
 *
 * Pilates
 *   Studio softness: Align, Airlift, Airbrush, Like a Cloud, Flow Y, Ebb to Street,
 *   Softsculpt, Alosoft, Muse, Groove, and official studio conjuntos (Airlift / Airbrush /
 *   Softsculpt / Alosoft Finesse).
 *
 * Gym
 *   Training pieces: Wunder Train, Energy, Swiftly, Hotty Hot, Track That, Fast and Free,
 *   Define, performance shorts (Airlift Energy / Airbrush Aura / Seamless Favorite, etc.).
 *
 * Everyday
 *   Everything else: bags, most hats, socks, clips, puffers / sherpa, Accolade,
 *   Scuba, Dance Studio, trousers, sweatpants, origin track, cover-ups.
 *
 * These labels are for browsing only. They are not official brand activity claims.
 */
import type { ActivitySlug, Product } from "./types";
import { products } from "./products";

export const ACTIVITIES: {
  slug: ActivitySlug;
  label: string;
  dek: string;
}[] = [
  { slug: "pilates", label: "Pilates", dek: "Prendas de estudio, suaves al cuerpo." },
  { slug: "gym", label: "Gym", dek: "Entrenamiento y piezas de rendimiento." },
  { slug: "tennis", label: "Tennis", dek: "Cancha: faldas, visores, Match Point." },
  { slug: "everyday", label: "Everyday", dek: "De la calle al estudio, sin cambio de registro." },
];

const PILATES_RE =
  /\b(align|airlift|airbrush|like a cloud|flow y|ebb to street|softsculpt|alosoft|muse|groove)\b/i;

const GYM_RE =
  /\b(wunder train|energy|swiftly|hotty hot|track that|fast and free|define)\b/i;

const TENNIS_RE = /\b(match point|visor|tennis)\b/i;

const EVERYDAY_NAME_RE =
  /\b(accolade|scuba|dance studio|puffer|sherpa|everywhere|sock|clip|bag|beanie|cap|trouser|sweatpant|track pant|coverup|cover-up|serenity|aspen|foxy|polar|fleece)\b/i;

export function activityOf(p: Product): ActivitySlug {
  if (p.activity === "pilates" || p.activity === "gym" || p.activity === "tennis" || p.activity === "everyday") {
    return p.activity;
  }
  const blob = `${p.name} ${p.category} ${p.categoryLabel}`;

  if (p.brand === "Gymshark" || p.brand === "On" || p.category === "sneakers") return "gym";
  if (p.brand === "UGG" || p.brand === "Crocs" || p.brand === "Birkenstock" || p.brand === "Fear of God ESSENTIALS" || p.category === "boots" || p.category === "slippers" || p.category === "zuecos") {
    return "everyday";
  }

  if (p.category === "faldas" || TENNIS_RE.test(blob)) return "tennis";

  const pilatesSet =
    p.category === "sets" &&
    /airlift|airbrush|softsculpt|alosoft|finesse/i.test(p.id + p.name);
  if (pilatesSet || PILATES_RE.test(blob)) return "pilates";

  const gymShort =
    p.category === "shorts" &&
    /airlift|airbrush|seamless|energy|hotty|track that/i.test(blob + p.id);
  if (gymShort || GYM_RE.test(blob) || (p.category === "shorts" && p.brand === "lululemon"))
    return "gym";

  if (EVERYDAY_NAME_RE.test(blob) || ["gorras", "accesorios"].includes(p.category)) {
    return "everyday";
  }

  if (p.category === "jackets" || p.category === "hoodies" || p.category === "pants") {
    return "everyday";
  }

  // Remaining bras / tops / leggings without a name match default to pilates (studio).
  if (["bras", "tops", "leggings", "sets"].includes(p.category)) return "pilates";

  return "everyday";
}

export function productsForActivity(slug: ActivitySlug): Product[] {
  return products.filter((p) => activityOf(p) === slug);
}

export function activityCounts(): Record<ActivitySlug, number> {
  return {
    pilates: productsForActivity("pilates").length,
    gym: productsForActivity("gym").length,
    tennis: productsForActivity("tennis").length,
    everyday: productsForActivity("everyday").length,
  };
}
