import Link from "next/link";
import { asset } from "@/lib/paths";
import { ACTIVITIES, productsForActivity } from "@/lib/activities";
import { iconos, laEdicion, productsByBrand, products } from "@/lib/products";
import { HorizontalRail } from "./HorizontalRail";
import { ProductCard } from "./ProductCard";

const ACTIVITY_IMG: Record<string, string> = {
  pilates: "align-pant-25--c0--1.webp",
  gym: "wunder-train-25--c0--1.webp",
  tennis: "accolade-crew-vintage-pink-1.webp",
  everyday: "everywhere-belt-bag--c0--1.webp",
};

export function Manifesto() {
  return (
    <section className="px-5 md:px-8 py-24 md:py-36 grid md:grid-cols-12 gap-10">
      <p className="hud tracking-[0.16em] text-mute md:col-span-3">Nota</p>
      <div className="md:col-span-8 md:col-start-5" data-reveal>
        <p className="editorial text-3xl md:text-5xl leading-snug max-w-3xl">
          Quiet luxury para el estudio: una selección de prendas auténticas,
          fotografiadas por las propias marcas, reunidas aquí como lookbook
          independiente.
        </p>
        <p className="mt-8 max-w-lg text-sm text-mute leading-relaxed">
          No somos Alo Yoga ni lululemon, ni estamos afiliados a ellas. Los
          precios son de este lookbook. La tienda es una demostración: el
          checkout no cobra ni pide tarjeta.
        </p>
      </div>
    </section>
  );
}

export function IconosSection() {
  const list = iconos();
  const featured = list[0];
  const rest = list.slice(1, 7);
  return (
    <section className="px-5 md:px-8 py-20 md:py-28 border-t border-line">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="hud tracking-[0.16em] text-mute">Selección curada</p>
          <h2 className="display text-5xl md:text-7xl mt-2">Iconos.</h2>
          <p className="editorial italic mt-4 text-mute max-w-md">
            Piezas esenciales del lookbook — no un ranking de ventas.
          </p>
        </div>
        <Link href="/coleccion/iconos" className="hidden md:inline hud tracking-[0.16em]">
          Ver iconos →
        </Link>
      </div>
      <div className="grid md:grid-cols-12 gap-6">
        <div className="md:col-span-6">
          {featured && <ProductCard product={featured} priority />}
        </div>
        <div className="md:col-span-6 grid grid-cols-2 gap-6">
          {rest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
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
    <section className="py-20 md:py-28 border-t border-line">
      <div className="px-5 md:px-8 mb-10">
        <p className="hud tracking-[0.16em] text-mute">Por marca</p>
        <h2 className="display text-5xl md:text-7xl mt-2">Colecciones.</h2>
      </div>
      <div className="grid md:grid-cols-2">
        {[
          {
            href: "/coleccion/alo",
            name: "Alo Yoga",
            count: aloCount,
            img: alo?.colors[0]?.imgs[0],
          },
          {
            href: "/coleccion/lululemon",
            name: "lululemon",
            count: luluCount,
            img: lulu?.colors[0]?.imgs[0],
          },
        ].map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="relative min-h-[64vw] md:min-h-[720px] overflow-hidden group bg-sand"
          >
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(`/images/${c.img}`)}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-ink/5" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-paper">
              <p className="hud tracking-[0.16em] text-paper/70">{c.count} estilos</p>
              <h3 className="display text-5xl md:text-7xl mt-2">{c.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ActivitySection() {
  return (
    <section className="px-5 md:px-8 py-20 md:py-28 border-t border-line">
      <div className="mb-10">
        <p className="hud tracking-[0.16em] text-mute">Por actividad</p>
        <h2 className="display text-5xl md:text-7xl mt-2">En uso.</h2>
        <p className="editorial italic mt-4 text-mute max-w-md">
          Una etiqueta curatorial por prenda, no una clasificación oficial de las marcas.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
        {ACTIVITIES.map((a) => {
          const img = ACTIVITY_IMG[a.slug];
          const n = productsForActivity(a.slug).length;
          return (
            <Link
              key={a.slug}
              href={`/coleccion/${a.slug}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-sand/40">
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(`/images/${img}`)}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                )}
              </div>
              <p className="display text-2xl md:text-4xl mt-3">{a.label}</p>
              <p className="hud text-[10px] tracking-[0.14em] text-mute mt-1">
                {n} estilos · {a.dek}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function EdicionSection() {
  return (
    <HorizontalRail
      eyebrow="En sala"
      title="La edición."
      dek="Estilos añadidos después de la cápsula inicial. No es un listado de novedades: no tenemos fechas de lanzamiento."
      products={laEdicion().slice(0, 16)}
      href="/coleccion/edicion"
    />
  );
}

export function InventoryNote() {
  return (
    <p className="sr-only">
      Inventario del lookbook: {products.length} estilos con fotografía oficial.
    </p>
  );
}
