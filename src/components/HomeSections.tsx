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
    <section className="px-5 md:px-10 py-28 md:py-40 grid md:grid-cols-12 gap-10">
      <p className="label text-mute md:col-span-3 md:pt-3">Una nota</p>
      <div className="md:col-span-8 md:col-start-5" data-reveal>
        <p className="editorial italic text-3xl md:text-5xl leading-[1.15] max-w-3xl">
          Un lujo que se siente en la piel: prendas auténticas, fotografiadas
          por las propias marcas, reunidas aquí con independencia y cuidado.
        </p>
        <p className="mt-8 max-w-lg text-sm text-mute leading-relaxed">
          No somos Alo Yoga ni lululemon, ni estamos afiliados a ellas. Los
          precios son de esta casa. El checkout es una prueba: no se realiza
          ningún cobro ni se piden datos de tarjeta.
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
    <section className="px-5 md:px-10 py-20 md:py-28">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="label text-mute">Selección</p>
          <h2 className="display italic text-5xl md:text-7xl mt-3">Iconos.</h2>
          <p className="editorial mt-4 text-mute max-w-md">
            Piezas que vuelven, una y otra vez. Una curaduría nuestra — no un
            ranking de ventas.
          </p>
        </div>
        <Link href="/coleccion/iconos" className="hidden md:inline label tracking-[0.16em] hover:text-wine">
          Ver iconos
        </Link>
      </div>
      <div className="grid md:grid-cols-12 gap-6 md:gap-8">
        <div className="md:col-span-7 md:row-span-2">
          {featured && <ProductCard product={featured} priority large />}
        </div>
        <div className="md:col-span-5 grid grid-cols-2 gap-5 md:gap-6">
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
    <section className="py-20 md:py-28">
      <div className="px-5 md:px-10 mb-12">
        <p className="label text-mute">Por casa</p>
        <h2 className="display italic text-5xl md:text-7xl mt-3">Las dos casas.</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-3 md:gap-4 px-5 md:px-10">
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
            className="relative min-h-[72vw] md:min-h-[760px] overflow-hidden group bg-rose-pale"
          >
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(`/images/${c.img}`)}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04] reveal-media"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate/60 via-chocolate/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 text-ivory">
              <p className="label tracking-[0.16em] text-ivory/75">{c.count} estilos</p>
              <h3 className="display italic text-5xl md:text-7xl mt-2">{c.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ActivitySection() {
  return (
    <section className="px-5 md:px-10 py-20 md:py-28">
      <div className="mb-12 md:grid md:grid-cols-12 md:gap-8 md:items-end">
        <div className="md:col-span-7">
          <p className="label text-mute">El ritual</p>
          <h2 className="display italic text-5xl md:text-7xl mt-3">Según el día.</h2>
        </div>
        <p className="editorial italic mt-4 md:mt-0 md:col-span-5 text-mute">
          Una etiqueta nuestra por prenda — no una clasificación oficial de las marcas.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {ACTIVITIES.map((a) => {
          const img = ACTIVITY_IMG[a.slug];
          const n = productsForActivity(a.slug).length;
          return (
            <Link key={a.slug} href={`/coleccion/${a.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-rose-pale/40">
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(`/images/${img}`)}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                )}
              </div>
              <p className="display italic text-2xl md:text-4xl mt-4">{a.label}</p>
              <p className="text-xs text-mute mt-1 leading-relaxed">
                {n} estilos. {a.dek}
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
      eyebrow="En la casa"
      title="La edición."
      dek="Estilos añadidos después de la cápsula inicial. No es un calendario de novedades: no tenemos fechas de lanzamiento."
      products={laEdicion().slice(0, 16)}
      href="/coleccion/edicion"
    />
  );
}

export function InventoryNote() {
  return (
    <p className="sr-only">
      Inventario: {products.length} estilos con fotografía oficial.
    </p>
  );
}
