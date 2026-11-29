"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { getProduct } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function FavoritosPage() {
  const { favs, ready } = useStore();
  const list = favs.map((id) => getProduct(id)).filter(Boolean);

  return (
    <div className="page-enter pt-28 md:pt-32 px-5 md:px-10 pb-24 min-h-[70vh]">
      <p className="label text-mute">Guardados</p>
      <h1 className="display italic text-6xl md:text-8xl mt-3">Favoritos.</h1>
      {!ready ? (
        <p className="mt-10 text-mute">Cargando…</p>
      ) : list.length === 0 ? (
        <div className="mt-12">
          <p className="editorial italic text-2xl text-mute">Todavía no hay piezas guardadas.</p>
          <Link href="/tienda" className="inline-block mt-6 label tracking-[0.16em] hover:text-wine">
            Ir a la tienda
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
          {list.map((p) => p && <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
