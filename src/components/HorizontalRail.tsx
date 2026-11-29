"use client";

import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import Link from "next/link";

export function HorizontalRail({
  eyebrow,
  title,
  dek,
  products,
  href: to,
  cta = "Ver todos",
}: {
  eyebrow: string;
  title: string;
  dek?: string;
  products: Product[];
  href?: string;
  cta?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <div className="px-5 md:px-10 flex items-end justify-between gap-6 mb-10">
        <div>
          <p className="label text-mute">{eyebrow}</p>
          <h2 className="display italic text-5xl md:text-7xl mt-3">{title}</h2>
          {dek && <p className="editorial italic mt-4 text-mute max-w-md">{dek}</p>}
        </div>
        {to && (
          <Link href={to} className="hidden md:inline label tracking-[0.16em] hover:text-wine">
            {cta}
          </Link>
        )}
      </div>
      <div className="rail flex gap-5 md:gap-7 overflow-x-auto px-5 md:px-10 snap-x snap-mandatory pb-4">
        {products.map((p, i) => (
          <div key={p.id} className="snap-start">
            <ProductCard product={p} priority={i < 3} variant="rail" />
          </div>
        ))}
      </div>
      {to && (
        <div className="px-5 md:px-10 mt-6 md:hidden">
          <Link href={to} className="label tracking-[0.16em] hover:text-wine">
            {cta}
          </Link>
        </div>
      )}
    </section>
  );
}
