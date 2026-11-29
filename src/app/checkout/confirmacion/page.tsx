"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreProvider";
import { getProduct } from "@/lib/products";
import { money } from "@/lib/format";

function ConfirmInner() {
  const params = useSearchParams();
  const id = params.get("id");
  const { orders, ready } = useStore();
  const order = orders.find((o) => o.id === id);

  if (!ready) return <p className="pt-32 px-5 text-mute">Cargando…</p>;

  if (!order) {
    return (
      <div className="page-enter pt-28 px-5 md:px-8 min-h-[60vh]">
        <h1 className="display text-5xl">No encontramos ese pedido.</h1>
        <p className="mt-4 text-mute text-sm">
          Las confirmaciones viven solo en este navegador.
        </p>
        <Link href="/tienda" className="inline-block mt-6 hud tracking-[0.16em]">
          Volver a la tienda →
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter pt-24 md:pt-28 px-5 md:px-8 pb-24 max-w-2xl">
      <p className="hud tracking-[0.16em] text-mute">Demostración</p>
      <h1 className="display text-6xl md:text-7xl mt-2">Pedido registrado.</h1>
      <p className="mt-6 text-sm text-mute leading-relaxed">
        No se realizó ningún cobro. Este es un resumen local, con el número{" "}
        <span className="text-ink">{order.id}</span>. No pedimos ni almacenamos
        datos de tarjeta.
      </p>
      <dl className="mt-10 space-y-2 text-sm">
        <div className="flex justify-between border-b border-line py-2">
          <dt className="text-mute">Nombre</dt>
          <dd>{order.customer.name}</dd>
        </div>
        <div className="flex justify-between border-b border-line py-2">
          <dt className="text-mute">Correo</dt>
          <dd>{order.customer.email}</dd>
        </div>
        <div className="flex justify-between border-b border-line py-2">
          <dt className="text-mute">Ciudad</dt>
          <dd>{order.customer.city}</dd>
        </div>
      </dl>
      <ul className="mt-8 space-y-3 text-sm">
        {order.items.map((item) => {
          const p = getProduct(item.id);
          if (!p) return null;
          return (
            <li key={`${item.id}-${item.color}-${item.size}`} className="flex justify-between gap-4">
              <span>
                {p.name} · {item.color} · {item.size} ×{item.qty}
              </span>
              <span>{money(p.price * item.qty)}</span>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 pt-4 border-t border-line flex justify-between">
        <span className="hud tracking-[0.14em]">Total</span>
        <span>{money(order.total)}</span>
      </div>
      <Link href="/" className="inline-block mt-10 hud tracking-[0.16em]">
        Volver al lookbook →
      </Link>
    </div>
  );
}

export default function ConfirmacionPage() {
  return (
    <Suspense fallback={<p className="pt-32 px-5 text-mute">Cargando…</p>}>
      <ConfirmInner />
    </Suspense>
  );
}
