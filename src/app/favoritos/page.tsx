"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { getProduct } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function FavoritosPage() {
  const { favs, ready } = useStore();
  const list = favs.map((id) => getProduct(id)).filter(Boolean);

  return (
    <div className="page-enter pt-24 md:pt-28 px-5 md:px-8 pb-24 min-h-[70vh]">
      <p className="hud tracking-[0.16em] text-mute">Guardados</p>
      <h1 className="display text-6xl md:text-8xl mt-2">Favoritos.</h1>
      {!ready ? (
        <p className="mt-10 text-mute">Cargando…</p>
      ) : list.length === 0 ? (
        <div className="mt-12">
          <p className="editorial text-2xl text-mute">Todavía no hay piezas guardadas.</p>
          <Link href="/tienda" className="inline-block mt-6 hud tracking-[0.16em]">
            Ir a la tienda →
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
          {list.map((p) => p && <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
