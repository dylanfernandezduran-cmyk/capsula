import Link from "next/link";
import { asset, productImage } from "@/lib/paths";
import { ACTIVITIES, productsForActivity } from "@/lib/activities";
import { ICONOS_COLOR, iconos, isOnPhoto, laEdicion, productsByBrand, products } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Moodboard } from "./Moodboard";

const ACTIVITY_IMG: Record<string, string> = {
  pilates: "align-pant-25--c0--1.webp",
  gym: "wunder-train-25--c0--1.webp",
  tennis: "accolade-crew-vintage-pink-1.webp",
  everyday: "everywhere-belt-bag--c0--1.webp",
};

const SHOP_CATEGORIES: { cat: string; label: string; img: string; contain?: boolean }[] = [
  { cat: "leggings", label: "Leggings", img: "7-8-high-waist-airlift-legging--black--1.webp" },
  { cat: "bras", label: "Bras", img: "airlift-intrigue-bra--black--2.webp" },
  { cat: "sets", label: "Conjuntos", img: "conjunto-softsculpt-precision--navy--1.webp" },
  { cat: "hoodies", label: "Sudaderas", img: "accolade-crew-vintage-pink-2.webp" },
  { cat: "pants", label: "Pantalones", img: "groove-black-2.webp" },
  { cat: "jackets", label: "Chamarras", img: "define-black-1.webp" },
  { cat: "sneakers", label: "Tenis", img: "on-cloud-6--sand-sand--1.webp", contain: true },
  { cat: "accesorios", label: "Accesorios", img: "90-s-claw-clip--black--2.webp", contain: true },
];

export function CategorySection() {
  return (
    <section className="py-12 md:py-16" aria-labelledby="comprar-por-categoria">
      <div className="px-5 md:px-8 flex items-end justify-between mb-6 md:mb-8">
        <h2 id="comprar-por-categoria" className="display text-2xl md:text-3xl">
          Compra por categoría
        </h2>
        <Link href="/tienda" className="nav-link border-b border-current pb-0.5">
          Ver todo
        </Link>
      </div>
      <ul className="rail flex gap-3 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:grid md:grid-cols-8 md:gap-4 md:overflow-visible md:px-8">
        {SHOP_CATEGORIES.map((c) => {
          const n = products.filter((p) => p.category === c.cat).length;
          return (
            <li key={c.cat} className="w-[38vw] shrink-0 snap-start sm:w-48 md:w-auto">
              <Link href={`/tienda?cat=${c.cat}`} className="group block">
                <div className={`relative aspect-[3/4] overflow-hidden ${c.contain ? "bg-[#f5f5f5]" : "bg-rose-pale"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={productImage(c.img)}
                    alt={c.label}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${c.contain ? "object-contain p-4" : "object-cover object-top"}`}
                  />
                </div>
                <p className="display text-base md:text-lg mt-2.5">{c.label}</p>
                <p className="text-xs text-mute">{n} estilos</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Manifesto() {
  return (
    <section className="px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-12 gap-8 border-t border-line">
      <p className="label text-mute md:col-span-3">Una nota</p>
      <div className="md:col-span-8 md:col-start-5" data-reveal>
        <p className="editorial text-xl md:text-3xl leading-snug max-w-3xl">
          Un lujo que se siente en la piel: prendas auténticas, fotografiadas
          por las propias marcas, reunidas aquí con independencia y cuidado.
        </p>
        <p className="mt-6 max-w-lg text-sm text-mute leading-relaxed">
          Somos una tienda independiente: no estamos afiliados a las marcas y
          los precios son de esta casa.
        </p>
      </div>
    </section>
  );
}

export function IconosSection() {
  const list = iconos().slice(0, 4);
  return (
    <section className="px-5 md:px-8 py-16 md:py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="display text-2xl md:text-3xl">Iconos</h2>
        <Link href="/coleccion/iconos" className="nav-link border-b border-current pb-0.5">
          Ver iconos
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-10 md:gap-x-5">
        {list.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 4} initialColor={ICONOS_COLOR[p.id]} />
        ))}
      </div>
    </section>
  );
}

export function LookCampaign() {
  return (
    <section className="relative min-h-[72vw] md:min-h-[85vh] overflow-hidden bg-rose-pale text-ivory">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/scuba-black-1.webp")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover reveal-media"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-10 max-w-xl">
        <h2 className="display text-3xl md:text-5xl">El lookbook</h2>
        <p className="editorial mt-3 text-ivory/90 max-w-md">
          Seis composiciones con fotografía oficial. Entra y señala una prenda
          para verla de cerca.
        </p>
        <Link href="/pasarela" className="nav-link inline-block mt-5 border-b border-current pb-0.5">
          Entrar
        </Link>
      </div>
    </section>
  );
}

export function BrandCollections() {
  const alo = productsByBrand("Alo Yoga")[0];
  const lulu = productsByBrand("lululemon")[0];
  const aloCount = productsByBrand("Alo Yoga").length;
  const luluCount = productsByBrand("lululemon").length;
  return (
    <section>
      <div className="grid md:grid-cols-2">
        {[
          {
            href: "/coleccion/alo",
            name: "Alo Yoga",
            dek: `${aloCount} estilos. Una casa, leída desde aquí.`,
            img: alo?.colors[0]?.imgs[0],
          },
          {
            href: "/coleccion/lululemon",
            name: "lululemon",
            dek: `${luluCount} estilos. La otra casa, con la misma independencia.`,
            img: lulu?.colors[0]?.imgs[0],
          },
        ].map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="relative min-h-[90vw] md:min-h-[80vh] overflow-hidden group bg-rose-pale text-ivory"
          >
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={productImage(c.img)}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03] reveal-media"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
              <h3 className="display text-3xl md:text-4xl">{c.name}</h3>
              <p className="editorial mt-2 text-ivory/90 max-w-sm">{c.dek}</p>
              <span className="nav-link inline-block mt-4 border-b border-current pb-0.5">Ver</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function MoreBrands() {
  const brands: { brand: "Fear of God ESSENTIALS" | "UGG" | "Gymshark" | "On" | "Crocs" | "Birkenstock"; href: string; name: string; dek: string }[] = [
    {
      brand: "Fear of God ESSENTIALS",
      href: "/coleccion/essentials",
      name: "ESSENTIALS",
      dek: "Sudaderas y pantalones. Fotografía oficial de fearofgod.com.",
    },
    {
      brand: "UGG",
      href: "/coleccion/ugg",
      name: "UGG",
      dek: "Botas y pantuflas de mujer. Fotografía oficial de la marca.",
    },
    {
      brand: "Gymshark",
      href: "/coleccion/gymshark",
      name: "Gymshark",
      dek: "Leggings y sudaderas de mujer. Fotografía oficial de gymshark.com.",
    },
    {
      brand: "On",
      href: "/coleccion/on",
      name: "On",
      dek: "Tenis Cloud de mujer. Fotografía oficial de on.com.",
    },
    {
      brand: "Crocs",
      href: "/coleccion/crocs",
      name: "Crocs",
      dek: "Zuecos Classic y collabs oficiales. Fotografía oficial de crocs.com.",
    },
    {
      brand: "Birkenstock",
      href: "/coleccion/birkenstock",
      name: "Birkenstock",
      dek: "Zuecos Boston de mujer. Fotografía oficial de birkenstock.com.",
    },
  ];
  return (
    <section className="px-5 md:px-8 py-16 md:py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="display text-2xl md:text-3xl">Más marcas</h2>
        <p className="editorial text-sm text-mute hidden md:block max-w-xs text-right">
          Nuevas casas en el lookbook, con la misma regla: fotografía oficial, sin afiliación.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {brands.map((b) => {
          const items = productsByBrand(b.brand);
          const cover = items[0];
          const img = cover?.colors[0]?.imgs[0];
          return (
            <Link key={b.brand} href={b.href} className="group block">
              <div className={`relative aspect-[4/5] overflow-hidden ${cover && isOnPhoto(cover) ? "bg-[#f5f5f5]" : "bg-rose-pale"}`}>
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={productImage(img)}
                    alt=""
                    className={`h-full w-full transition-transform duration-1000 group-hover:scale-[1.04] ${cover && isOnPhoto(cover) ? "object-contain p-6" : "object-cover"}`}
                    loading="lazy"
                  />
                )}
              </div>
              <p className="display text-lg md:text-xl mt-3">{b.name}</p>
              <p className="text-xs text-mute mt-1">{items.length} estilos · {b.dek}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function ActivitySection() {
  return (
    <section className="px-5 md:px-8 py-16 md:py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="display text-2xl md:text-3xl">Según el día</h2>
        <p className="editorial text-sm text-mute hidden md:block max-w-xs text-right">
          Una etiqueta nuestra — no una clasificación oficial de las marcas.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
        {ACTIVITIES.map((a) => {
          const img = ACTIVITY_IMG[a.slug];
          const n = productsForActivity(a.slug).length;
          return (
            <Link key={a.slug} href={`/coleccion/${a.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-rose-pale">
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={productImage(img)}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                )}
              </div>
              <p className="display text-lg md:text-xl mt-3">{a.label}</p>
              <p className="text-xs text-mute mt-1">{n} estilos</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function EdicionSection() {
  const list = laEdicion().slice(0, 4);
  return (
    <section className="px-5 md:px-8 py-16 md:py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="display text-2xl md:text-3xl">La edición</h2>
        <Link href="/coleccion/edicion" className="nav-link border-b border-current pb-0.5">
          Ver la edición
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-10 md:gap-x-5">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export function MoodboardSection() {
  return <Moodboard />;
}

export function InventoryNote() {
  return (
    <p className="sr-only">
      Inventario: {products.length} estilos con fotografía oficial.
    </p>
  );
}
