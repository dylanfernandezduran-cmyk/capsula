"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { productImage } from "@/lib/paths";
import { money } from "@/lib/format";
import { isOnPhoto } from "@/lib/products";
import { useStore } from "@/context/StoreProvider";
import { ColorSwatches } from "./ColorSwatches";
import { IconHeart } from "./icons";
import clsx from "clsx";

export function ProductCard({
  product,
  priority = false,
  variant = "grid",
  large = false,
  initialColor,
}: {
  product: Product;
  priority?: boolean;
  variant?: "grid" | "rail";
  large?: boolean;
  initialColor?: string;
}) {
  const { toggleFav, isFav } = useStore();
  const [color, setColor] = useState(initialColor ?? product.colors[0]?.n);
  const [pop, setPop] = useState(false);
  const way = product.colors.find((c) => c.n === color) ?? product.colors[0];
  const primary = way?.imgs[0];
  const hover = way?.imgs[1];
  const fav = isFav(product.id);
  const href =
    color && color !== product.colors[0]?.n
      ? `/producto/${product.id}?color=${encodeURIComponent(color)}`
      : `/producto/${product.id}`;

  return (
    <article className={clsx("group relative", variant === "rail" && "w-[72vw] sm:w-72 shrink-0")}>
      <Link href={href} className="block">
        <div
          className={clsx(
            "relative overflow-hidden",
            isOnPhoto(product) ? "bg-[#f5f5f5]" : "bg-rose-pale",
            large ? "aspect-[3/4] md:min-h-[640px]" : "aspect-[3/4]",
          )}
        >
          {primary && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={productImage(primary)}
              alt={`${product.name} — ${way?.n ?? ""}`}
              width={600}
              height={isOnPhoto(product) ? 600 : 800}
              loading={priority ? "eager" : "lazy"}
              className={clsx(
                "absolute inset-0 h-full w-full transition-opacity duration-700 group-hover:opacity-0",
                isOnPhoto(product) ? "object-contain p-5 md:p-7" : "object-cover",
              )}
            />
          )}
          {(hover ?? primary) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={productImage(hover ?? primary)}
              alt=""
              width={600}
              height={isOnPhoto(product) ? 600 : 800}
              loading="lazy"
              className={clsx(
                "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 group-hover:opacity-100",
                isOnPhoto(product) ? "object-contain p-5 md:p-7" : "object-cover",
              )}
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
          "absolute top-3 right-3 p-1.5 text-chocolate/70 hover:text-wine",
          fav && "text-wine",
          pop && "fav-pop",
        )}
      >
        <IconHeart size={16} filled={fav} />
      </button>
      <div className="mt-2.5 flex items-start justify-between gap-3">
        <Link
          href={href}
          className="display min-w-0 text-[12px] md:text-[13px] leading-snug"
        >
          {product.name}
        </Link>
        <p className="shrink-0 text-[13px] md:text-sm">{money(product.price)}</p>
      </div>
      {product.colors.length > 1 && (
        <div className="mt-2">
          <ColorSwatches
            colors={product.colors}
            value={color}
            onChange={setColor}
            size="sm"
            moreHref={href}
          />
        </div>
      )}
    </article>
  );
}
