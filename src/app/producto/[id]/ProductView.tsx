"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { productImage } from "@/lib/paths";
import { money, sizeHeading, sizesForProduct } from "@/lib/format";
import { useStore } from "@/context/StoreProvider";
import { ColorSwatches } from "@/components/ColorSwatches";
import { IconExternal, IconHeart } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { Medidas } from "@/components/Medidas";
import { isOnPhoto, products } from "@/lib/products";
import { activityOf, ACTIVITIES } from "@/lib/activities";
import clsx from "clsx";

export function ProductView({ product }: { product: Product }) {
  const { addToCart, toggleFav, isFav } = useStore();
  const [color, setColor] = useState(product.colors[0]?.n ?? "");
  const initialSizes = sizesForProduct(product);
  // Con una sola talla (Unitalla) se preselecciona; si no, la clienta debe escogerla.
  const [size, setSize] = useState(initialSizes.length === 1 ? initialSizes[0] : "");
  const [sizeError, setSizeError] = useState(false);
  const [shot, setShot] = useState(0);
  const way = product.colors.find((c) => c.n === color) ?? product.colors[0];
  const imgs = way?.imgs ?? [];
  const current = imgs[Math.min(shot, Math.max(0, imgs.length - 1))];
  const fav = isFav(product.id);
  const sizes = sizesForProduct(product);
  const activity = activityOf(product);
  const activityMeta = ACTIVITIES.find((a) => a.slug === activity);

  // Respeta el color elegido en la tarjeta (?color=...).
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("color");
    if (wanted && product.colors.some((c) => c.n === wanted)) {
      setColor(wanted);
      setShot(0);
    }
  }, [product]);

  const related = useMemo(() => {
    return products
      .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 8);
  }, [product]);

  function add() {
    if (!size) {
      setSizeError(true);
      return;
    }
    addToCart({ id: product.id, color: way?.n ?? color, size, qty: 1 });
  }

  return (
    <div className="page-enter pt-16">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-0">
        <div className={clsx("lg:col-span-7", isOnPhoto(product) ? "bg-[#f5f5f5]" : "bg-rose-pale")}>
          <button
            type="button"
            className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[88vh] overflow-hidden w-full block"
            onClick={() => setShot((s) => (imgs.length ? (s + 1) % imgs.length : s))}
            aria-label="Ver la siguiente fotografía"
          >
            {current && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={current}
                src={productImage(current)}
                alt={`${product.name} — ${way?.n ?? ""}`}
                decoding="async"
                className={clsx(
                  "h-full w-full reveal-media is-in",
                  isOnPhoto(product) ? "object-contain p-6 md:p-10 lg:p-14" : "object-cover",
                )}
              />
            )}
            {imgs.length > 1 && (
              <span className="absolute bottom-4 left-4 label text-mute">
                {String(Math.min(shot, imgs.length - 1) + 1).padStart(2, "0")} · {String(imgs.length).padStart(2, "0")}
              </span>
            )}
          </button>
          {imgs.length > 1 && (
            <ul className="flex gap-2 p-3 overflow-x-auto rail">
              {imgs.map((img, i) => (
                <li key={img}>
                  <button
                    type="button"
                    onClick={() => setShot(i)}
                    className={clsx(
                      "h-20 w-16 overflow-hidden border",
                      i === shot ? "border-wine" : "border-transparent",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={productImage(img)} alt="" loading="lazy" decoding="async" className={clsx("h-full w-full", isOnPhoto(product) ? "object-contain bg-[#f5f5f5] p-1" : "object-cover")} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5 px-5 md:px-8 pb-16 lg:pt-10 lg:sticky lg:top-20 self-start">
          <p className="label text-mute">{product.brand}</p>
          <h1 className="display text-xl md:text-2xl mt-3 leading-[1.05]">{product.name}</h1>
          <p className="mt-3 text-sm">{money(product.price)}</p>
          <p className="mt-6 editorial text-[15px] leading-relaxed max-w-md">{product.desc}</p>

          <div className="mt-8">
            <p className="label text-mute mb-3">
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
            <p className="label text-mute mb-3">{sizeHeading(product.category, product.brand)}</p>
            <div className="flex flex-wrap gap-4">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  className={clsx(
                    "text-sm pb-0.5 border-b",
                    size === s ? "border-chocolate" : "border-transparent text-mute",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && (
              <p role="alert" className="mt-3 text-sm text-wine">
                Escoge tu talla para añadirla al bolso.
              </p>
            )}
            <p className="mt-2 text-[11px] text-mute">
              Tallas de demostración · no hay inventario por talla.
            </p>
          </div>

          <div className="mt-8 flex gap-3">
            <button type="button" onClick={add} className="btn-ghost flex-1 h-12">
              {size ? "Añadir al bolso" : "Escoge tu talla"}
            </button>
            <button
              type="button"
              aria-label={fav ? "Quitar de favoritos" : "Añadir a favoritos"}
              aria-pressed={fav}
              onClick={() => toggleFav(product.id)}
              className={clsx("grid h-12 w-12 place-items-center border border-line", fav && "text-wine border-wine")}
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
          </dl>
          <Medidas product={product} />
          {product.set_pieces && (
            <dl className="text-sm">
              <div className="flex justify-between border-b border-line py-2 gap-4">
                <dt className="text-mute shrink-0">El conjunto incluye</dt>
                <dd className="text-right">{product.set_pieces.join(" · ")}</dd>
              </div>
            </dl>
          )}

          <p className="mt-8 text-[12px] text-mute leading-relaxed">
            Fotografía y nombre oficiales de {product.brand}. Esta casa no está
            afiliada a la marca.
            {product.official ? (
              <>
                {" "}
                <a
                  href={product.official}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink"
                >
                  Ficha oficial <IconExternal size={12} />
                </a>
              </>
            ) : null}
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

          <div className="mt-8 text-[12px] text-mute leading-relaxed border-t border-line pt-6">
            <p className="label text-chocolate mb-2">Condiciones</p>
            <p>Envío: por confirmar.</p>
            <p>Devoluciones: por confirmar.</p>
            <p className="mt-2">El checkout es una prueba: no se realiza ningún cobro.</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="px-5 md:px-8 py-16 border-t border-line">
          <h2 className="display text-2xl md:text-3xl mb-10">También te puede gustar</h2>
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
