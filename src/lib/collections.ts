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
      eyebrow: "La casa",
      dek: "Estilos Alo Yoga con fotografía oficial de la marca. Esta casa no está afiliada a Alo.",
      items: productsByBrand("Alo Yoga"),
    },
    {
      slug: "lululemon",
      title: "lululemon",
      eyebrow: "La casa",
      dek: "Estilos lululemon con fotografía oficial de la marca. Esta casa no está afiliada a lululemon.",
      items: productsByBrand("lululemon"),
    },
    {
      slug: "essentials",
      title: "Fear of God ESSENTIALS",
      eyebrow: "La casa",
      dek: "Sudaderas y pantalones Fear of God ESSENTIALS con fotografía oficial de fearofgod.com. Esta casa no está afiliada a Fear of God ni a ESSENTIALS.",
      items: productsByBrand("Fear of God ESSENTIALS"),
    },
    {
      slug: "ugg",
      title: "UGG",
      eyebrow: "La casa",
      dek: "Botas y pantuflas de mujer UGG con fotografía oficial de la marca. Esta casa no está afiliada a UGG.",
      items: productsByBrand("UGG"),
    },
    {
      slug: "gymshark",
      title: "Gymshark",
      eyebrow: "La casa",
      dek: "Leggings y sudaderas de mujer Gymshark con fotografía oficial de gymshark.com. Esta casa no está afiliada a Gymshark.",
      items: productsByBrand("Gymshark"),
    },
    {
      slug: "on",
      title: "On",
      eyebrow: "La casa",
      dek: "Tenis Cloud de mujer On con fotografía oficial de on.com. Esta casa no está afiliada a On.",
      items: productsByBrand("On"),
    },
    {
      slug: "crocs",
      title: "Crocs",
      eyebrow: "La casa",
      dek: "Zuecos Classic y collabs oficiales de mujer, con fotografía oficial de crocs.com. Esta casa no está afiliada a Crocs.",
      items: productsByBrand("Crocs"),
    },
    {
      slug: "birkenstock",
      title: "Birkenstock",
      eyebrow: "La casa",
      dek: "Zuecos Boston de mujer con fotografía oficial de birkenstock.com. Esta casa no está afiliada a Birkenstock.",
      items: productsByBrand("Birkenstock"),
    },
    {
      slug: "iconos",
      title: "Iconos",
      eyebrow: "Selección",
      dek: "Piezas que vuelven, una y otra vez. No es un ranking de ventas ni un listado oficial de las marcas.",
      items: iconos(),
    },
    {
      slug: "edicion",
      title: "La edición",
      eyebrow: "En la casa",
      dek: "Estilos añadidos después de la cápsula inicial. No es un calendario de novedades: no tenemos fechas de lanzamiento.",
      items: laEdicion(),
    },
  ];

  const activities: Collection[] = ACTIVITIES.map((a) => ({
    slug: a.slug,
    title: a.label,
    eyebrow: "El ritual",
    dek: `${a.dek} Etiqueta nuestra, no una clasificación oficial de las marcas.`,
    items: productsForActivity(a.slug as ActivitySlug),
  }));

  const cats: Collection[] = CATEGORIES.map((c) => ({
    slug: c.id,
    title: c.label,
    eyebrow: "Categoría",
    dek: `${c.label}, con fotografía oficial.`,
    items: productsByCategory(c.id),
  }));

  return [...brands, ...activities, ...cats];
}

export function getCollection(slug: string): Collection | undefined {
  return allCollections().find((c) => c.slug === slug);
}
