"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { asset } from "@/lib/paths";
import { money, sizesFor } from "@/lib/format";
import { useStore } from "@/context/StoreProvider";
import { ColorSwatches } from "@/components/ColorSwatches";
import { IconExternal, IconHeart } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { activityOf, ACTIVITIES } from "@/lib/activities";
import clsx from "clsx";

export function ProductView({ product }: { product: Product }) {
  const { addToCart, toggleFav, isFav } = useStore();
  const [color, setColor] = useState(product.colors[0]?.n ?? "");
  const [size, setSize] = useState(sizesFor(product.category)[0]);
  const [shot, setShot] = useState(0);
  const way = product.colors.find((c) => c.n === color) ?? product.colors[0];
  const imgs = way?.imgs ?? [];
  const current = imgs[Math.min(shot, Math.max(0, imgs.length - 1))];
  const fav = isFav(product.id);
  const sizes = sizesFor(product.category);
  const activity = activityOf(product);
  const activityMeta = ACTIVITIES.find((a) => a.slug === activity);

  const related = useMemo(() => {
    return products
      .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 8);
  }, [product]);

  function add() {
    addToCart({ id: product.id, color: way?.n ?? color, size, qty: 1 });
  }

  return (
    <div className="page-enter pt-20 md:pt-24">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-0">
        <div className="lg:col-span-7 bg-sand/20">
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[85vh] overflow-hidden">
            {current && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(`/images/${current}`)}
                alt={`${product.name} — ${way?.n ?? ""}`}
                className="h-full w-full object-cover"
              />
            )}
          </div>
          {imgs.length > 1 && (
            <ul className="flex gap-2 p-3 overflow-x-auto rail">
              {imgs.map((img, i) => (
                <li key={img}>
                  <button
                    type="button"
                    onClick={() => setShot(i)}
                    className={clsx(
                      "h-20 w-16 overflow-hidden border",
                      i === shot ? "border-ink" : "border-transparent",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(`/images/${img}`)} alt="" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5 px-5 md:px-10 pb-16 lg:pt-16 lg:sticky lg:top-20 self-start">
          <p className="hud tracking-[0.16em] text-mute">{product.brand}</p>
          <h1 className="display text-4xl md:text-5xl mt-3 leading-[0.95]">{product.name}</h1>
          <p className="mt-4 text-lg">{money(product.price)}</p>
          <p className="mt-6 text-sm leading-relaxed text-mute max-w-md">{product.desc}</p>

          <div className="mt-8">
            <p className="hud tracking-[0.14em] text-mute mb-3">
              Color · {way?.n}
            </p>
            <ColorSwatches
              colors={product.colors}
              value={color}
              onChange={(n) => {
                setColor(n);
                setShot(0);
              }}
            />
          </div>

          <div className="mt-8">
            <p className="hud tracking-[0.14em] text-mute mb-3">Talla</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={clsx(
                    "h-10 min-w-12 px-3 border text-sm",
                    size === s ? "border-ink bg-ink text-paper" : "border-line",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-mute">
              Tallas de demostración · no hay inventario por talla.
            </p>
          </div>

          <div className="mt-8 flex gap-3">
            <button type="button" onClick={add} className="btn-ink flex-1 h-12">
              Añadir al bolso
            </button>
            <button
              type="button"
              aria-label={fav ? "Quitar de favoritos" : "Añadir a favoritos"}
              aria-pressed={fav}
              onClick={() => toggleFav(product.id)}
              className="grid h-12 w-12 place-items-center border border-line"
            >
              <IconHeart filled={fav} />
            </button>
          </div>

          <dl className="mt-10 space-y-3 text-sm">
            <div className="flex justify-between border-b border-line py-2">
              <dt className="text-mute">Categoría</dt>
              <dd>{product.categoryLabel}</dd>
            </div>
            {activityMeta && (
              <div className="flex justify-between border-b border-line py-2">
                <dt className="text-mute">Actividad</dt>
                <dd>
                  <Link href={`/coleccion/${activity}`} className="underline-offset-4 hover:underline">
                    {activityMeta.label}
                  </Link>
                </dd>
              </div>
            )}
            {product.set_pieces && (
              <div className="flex justify-between border-b border-line py-2 gap-4">
                <dt className="text-mute shrink-0">El conjunto incluye</dt>
                <dd className="text-right">{product.set_pieces.join(" · ")}</dd>
              </div>
            )}
          </dl>

          <p className="mt-8 text-[12px] text-mute leading-relaxed">
            Fotografía y nombre oficiales de {product.brand}. Este lookbook no está
            afiliado a la marca.{" "}
            <a
              href={product.official}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-ink"
            >
              Ficha oficial <IconExternal size={12} />
            </a>
            {product.official_bottom && (
              <>
                {" "}
                ·{" "}
                <a
                  href={product.official_bottom}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink"
                >
                  Pieza inferior <IconExternal size={12} />
                </a>
              </>
            )}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="px-5 md:px-8 py-20 border-t border-line">
          <p className="hud tracking-[0.16em] text-mute">También en sala</p>
          <h2 className="display text-4xl md:text-6xl mt-2 mb-10">Cerca de esta pieza.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
