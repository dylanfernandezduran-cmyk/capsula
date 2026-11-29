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
}: {
  product: Product;
  priority?: boolean;
  variant?: "grid" | "rail";
}) {
  const { toggleFav, isFav } = useStore();
  const [color, setColor] = useState(product.colors[0]?.n);
  const way = product.colors.find((c) => c.n === color) ?? product.colors[0];
  const primary = way?.imgs[0];
  const hover = way?.imgs[1];
  const fav = isFav(product.id);

  return (
    <article className={clsx("group relative", variant === "rail" && "w-[72vw] sm:w-72 shrink-0")}>
      <Link href={`/producto/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-sand/30">
          {primary && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(`/images/${primary}`)}
              alt={`${product.name} — ${way?.n ?? ""}`}
              width={600}
              height={800}
              loading={priority ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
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
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </div>
      </Link>
      <button
        type="button"
        aria-label={fav ? "Quitar de favoritos" : "Añadir a favoritos"}
        aria-pressed={fav}
        onClick={() => toggleFav(product.id)}
        className="absolute top-3 right-3 p-1.5 text-ink/80 hover:text-ink"
      >
        <IconHeart size={18} filled={fav} />
      </button>
      <div className="mt-3">
        <p className="hud text-[10px] tracking-[0.14em] text-mute">{product.brand}</p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <Link
            href={`/producto/${product.id}`}
            className="min-w-0 text-[13px] leading-snug"
          >
            {product.name}
          </Link>
          <p className="shrink-0 text-[13px]">{money(product.price)}</p>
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
