"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreProvider";
import { getProduct, isOnPhoto } from "@/lib/products";
import clsx from "clsx";
import { productImage } from "@/lib/paths";
import { money } from "@/lib/format";
import { IconClose, IconMinus, IconPlus } from "./icons";

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, updateQty, remove, cartTotal } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Cerrar bolso"
            className="fixed inset-0 z-[60] cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-label="Bolso"
            className="fixed top-0 right-0 z-[70] flex h-dvh w-full max-w-md flex-col bg-ivory text-chocolate"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-line">
              <p className="display text-xl">El bolso</p>
              <button type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar">
                <IconClose />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div>
                  <p className="display text-xl">El bolso está vacío</p>
                  <p className="editorial text-sm text-mute mt-3">Recorre la tienda o el lookbook y añade una pieza.</p>
                </div>
              ) : (
                <ul className="flex flex-col gap-6">
                  {cart.map((item) => {
                    const p = getProduct(item.id);
                    if (!p) return null;
                    const color = p.colors.find((c) => c.n === item.color) ?? p.colors[0];
                    const img = color?.imgs[0];
                    return (
                      <li key={`${item.id}-${item.color}-${item.size}`} className="flex gap-4">
                        <Link
                          href={`/producto/${p.id}`}
                          onClick={() => setCartOpen(false)}
                          className={clsx("relative h-28 w-24 shrink-0 overflow-hidden", p && isOnPhoto(p) ? "bg-[#f5f5f5]" : "bg-rose-pale/40")}
                        >
                          {img && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={productImage(img)}
                              alt=""
                              className={clsx("h-full w-full", p && isOnPhoto(p) ? "object-contain p-1.5" : "object-cover")}
                            />
                          )}
                        </Link>
                        <div className="min-w-0 flex-1">
                          <p className="label text-[10px] text-mute">{p.brand}</p>
                          <Link
                            href={`/producto/${p.id}`}
                            onClick={() => setCartOpen(false)}
                            className="block text-sm leading-snug mt-0.5"
                          >
                            {p.name}
                          </Link>
                          <p className="mt-1 text-xs text-mute">
                            {item.color} · {item.size}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-3 border border-line px-2 py-1">
                              <button
                                type="button"
                                aria-label="Quitar uno"
                                onClick={() => updateQty(item, item.qty - 1)}
                              >
                                <IconMinus size={14} />
                              </button>
                              <span className="text-[12px] w-4 text-center">{item.qty}</span>
                              <button
                                type="button"
                                aria-label="Añadir uno"
                                onClick={() => updateQty(item, item.qty + 1)}
                              >
                                <IconPlus size={14} />
                              </button>
                            </div>
                            <span className="text-sm">{money(p.price * item.qty)}</span>
                          </div>
                          <button
                            type="button"
                            className="mt-2 text-[11px] tracking-[0.08em] uppercase text-mute hover:text-wine"
                            onClick={() => remove(item)}
                          >
                            Quitar
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-line px-6 py-5">
              <div className="flex justify-between text-sm mb-4">
                <span>Total</span>
                <span>{money(cartTotal)}</span>
              </div>
              <p className="text-[11px] text-mute mb-4 leading-relaxed">
                Pedido de prueba · no se realiza ningún cobro y no pedimos datos de tarjeta.
              </p>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="btn-ghost flex h-12 items-center justify-center gap-3 w-full"
              >
                Continuar al pedido
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
