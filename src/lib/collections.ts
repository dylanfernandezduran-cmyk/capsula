import type { Product } from "./types";
import {
  iconos,
  laEdicion,
  productsByBrand,
  productsByCategory,
  CATEGORIES,
} from "./products";
import { ACTIVITIES, productsForActivity } from "./activities";
import type { ActivitySlug } from "./types";

export type Collection = {
  slug: string;
  title: string;
  eyebrow: string;
  dek: string;
  items: Product[];
};

export function allCollections(): Collection[] {
  const brands: Collection[] = [
    {
      slug: "alo",
      title: "Alo Yoga",
      eyebrow: "Colección",
      dek: "Estilos Alo Yoga con fotografía oficial de la marca. Este lookbook no está afiliado a Alo.",
      items: productsByBrand("Alo Yoga"),
    },
    {
      slug: "lululemon",
      title: "lululemon",
      eyebrow: "Colección",
      dek: "Estilos lululemon con fotografía oficial de la marca. Este lookbook no está afiliado a lululemon.",
      items: productsByBrand("lululemon"),
    },
    {
      slug: "iconos",
      title: "Iconos",
      eyebrow: "Selección curada",
      dek: "Piezas esenciales del lookbook. No es un ranking de ventas ni un listado oficial de las marcas.",
      items: iconos(),
    },
    {
      slug: "edicion",
      title: "La edición",
      eyebrow: "En sala",
      dek: "Estilos añadidos después de la cápsula inicial. No es un listado de novedades: no tenemos fechas de lanzamiento.",
      items: laEdicion(),
    },
  ];

  const activities: Collection[] = ACTIVITIES.map((a) => ({
    slug: a.slug,
    title: a.label,
    eyebrow: "Por actividad",
    dek: `${a.dek} Etiqueta curatorial de este lookbook, no una clasificación oficial de las marcas.`,
    items: productsForActivity(a.slug as ActivitySlug),
  }));

  const cats: Collection[] = CATEGORIES.map((c) => ({
    slug: c.id,
    title: c.label,
    eyebrow: "Categoría",
    dek: `${c.label} del lookbook, con fotografía oficial.`,
    items: productsByCategory(c.id),
  }));

  return [...brands, ...activities, ...cats];
}

export function getCollection(slug: string): Collection | undefined {
  return allCollections().find((c) => c.slug === slug);
}
