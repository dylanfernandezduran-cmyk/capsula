"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { useStore } from "@/context/StoreProvider";
import { isOnPhoto, getProduct } from "@/lib/products";
import { productImage } from "@/lib/paths";
import { money } from "@/lib/format";
import type { OrderCustomer } from "@/lib/types";

export default function CheckoutPage() {
  const { cart, cartTotal, placeOrder, ready } = useStore();
  const router = useRouter();
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (cart.length === 0) {
      setError("El bolso está vacío.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const customer: OrderCustomer = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      city: String(data.get("city") ?? "").trim(),
      address: String(data.get("address") ?? "").trim(),
      notes: String(data.get("notes") ?? "").trim(),
    };
    if (!customer.name || !customer.email || !customer.city) {
      setError("Nombre, correo y ciudad son suficientes para esta demostración.");
      return;
    }
    const order = placeOrder(customer);
    router.push(`/checkout/confirmacion/?id=${order.id}`);
  }

  return (
    <div className="page-enter pt-20 md:pt-24 px-5 md:px-8 pb-24">
      <p className="label text-mute">Pedido de prueba</p>
      <h1 className="display text-3xl md:text-5xl mt-2">El pedido</h1>
      <p className="mt-4 max-w-xl text-sm text-mute leading-relaxed">
        Este es un flujo de prueba: no se realiza ningún cobro y no pedimos
        datos de tarjeta. El resumen se guarda solo en este navegador.
        Envío y devoluciones: por confirmar.
      </p>

      <form onSubmit={onSubmit} className="mt-12 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Field name="name" label="Nombre" required autoComplete="name" />
          <Field name="email" label="Correo" type="email" required autoComplete="email" />
          <Field name="phone" label="Teléfono" type="tel" autoComplete="tel" />
          <Field name="city" label="Ciudad" required autoComplete="address-level2" />
          <Field name="address" label="Dirección (opcional)" autoComplete="street-address" />
          <label className="block">
            <span className="label text-mute">Notas</span>
            <textarea
              name="notes"
              rows={4}
              className="mt-2 w-full bg-transparent border-b border-line py-2 text-sm outline-none focus:border-chocolate resize-none"
            />
          </label>
          {error && <p className="text-sm text-rose">{error}</p>}
          <button type="submit" className="btn-ink h-12 w-full md:w-auto md:px-12 mt-2">
            Confirmar el pedido de prueba
          </button>
        </div>

        <aside className="lg:col-span-5 border border-line p-6 h-fit">
          <p className="label mb-5">Resumen</p>
          {!ready || cart.length === 0 ? (
            <p className="text-sm text-mute">
              El bolso está vacío.{" "}
              <Link href="/tienda" className="underline">
                Ir a la tienda
              </Link>
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {cart.map((item) => {
                const p = getProduct(item.id);
                if (!p) return null;
                const img = (p.colors.find((c) => c.n === item.color) ?? p.colors[0])?.imgs[0];
                return (
                  <li key={`${item.id}-${item.color}-${item.size}`} className="flex gap-3">
                    {img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={productImage(img)}
                        alt=""
                        className={clsx("h-20 w-16", isOnPhoto(p) ? "object-contain bg-[#f5f5f5] p-1" : "object-cover bg-rose-pale/40")}
                      />
                    )}
                    <div className="min-w-0 flex-1 text-sm">
                      <p>{p.name}</p>
                      <p className="text-mute text-xs mt-1">
                        {item.color} · {item.size} · ×{item.qty}
                      </p>
                    </div>
                    <p className="text-sm">{money(p.price * item.qty)}</p>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="mt-6 pt-4 border-t border-line flex justify-between text-sm">
            <span>Total</span>
            <span>{money(cartTotal)}</span>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="label text-mute">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full bg-transparent border-b border-line py-2 text-sm outline-none focus:border-chocolate"
      />
    </label>
  );
}
