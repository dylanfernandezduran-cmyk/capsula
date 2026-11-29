"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { asset } from "@/lib/paths";
import { money } from "@/lib/format";
import { useStore } from "@/context/StoreProvider";
import { ColorSwatches } from "./ColorSwatches";
import { IconHeart } from "./icons";
import clsx from "clsx";

export function ProductCard({
  product,
  priority = false,
  variant = "grid",
  large = false,
}: {
  product: Product;
  priority?: boolean;
  variant?: "grid" | "rail";
  large?: boolean;
}) {
  const { toggleFav, isFav } = useStore();
  const [color, setColor] = useState(product.colors[0]?.n);
  const [pop, setPop] = useState(false);
  const way = product.colors.find((c) => c.n === color) ?? product.colors[0];
  const primary = way?.imgs[0];
  const hover = way?.imgs[1];
  const fav = isFav(product.id);

  return (
    <article className={clsx("group relative", variant === "rail" && "w-[72vw] sm:w-72 shrink-0")}>
      <Link href={`/producto/${product.id}`} className="block">
        <div
          className={clsx(
            "relative overflow-hidden bg-rose-pale/35",
            large ? "aspect-[4/5] md:aspect-[3/4] md:min-h-[640px]" : "aspect-[3/4]",
          )}
        >
          {primary && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(`/images/${primary}`)}
              alt={`${product.name} — ${way?.n ?? ""}`}
              width={600}
              height={800}
              loading={priority ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-0"
            />
          )}
          {(hover ?? primary) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(`/images/${hover ?? primary}`)}
              alt=""
              width={600}
              height={800}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </div>
      </Link>
      <button
        type="button"
        aria-label={fav ? "Quitar de favoritos" : "Añadir a favoritos"}
        aria-pressed={fav}
        onClick={() => {
          toggleFav(product.id);
          setPop(true);
          window.setTimeout(() => setPop(false), 450);
        }}
        className={clsx(
          "absolute top-3 right-3 p-1.5 text-chocolate/80 hover:text-wine",
          fav && "text-wine",
          pop && "fav-pop",
        )}
      >
        <IconHeart size={18} filled={fav} />
      </button>
      <div className="mt-3">
        <p className="label text-[10px] text-mute">{product.brand}</p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <Link
            href={`/producto/${product.id}`}
            className="min-w-0 text-[14px] leading-snug"
          >
            {product.name}
          </Link>
          <p className="shrink-0 text-[14px]">{money(product.price)}</p>
        </div>
      </div>
      {product.colors.length > 1 && (
        <div className="mt-2">
          <ColorSwatches colors={product.colors} value={color} onChange={setColor} size="sm" />
        </div>
      )}
    </article>
  );
}
