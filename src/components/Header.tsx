"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreProvider";
import { IconBag, IconClose, IconHeart, IconMenu } from "./icons";
import { NAV, NAV_COLLECTIONS, SITE_NAME } from "@/lib/site";
import clsx from "clsx";

export function Header() {
  const path = usePathname();
  const { cartCount, setCartOpen, favs } = useStore();
  const [open, setOpen] = useState(false);
  const [coleccion, setColeccion] = useState(false);

  useEffect(() => {
    setOpen(false);
    setColeccion(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-4 left-4 right-4 md:top-5 md:left-8 md:right-8 z-50">
        <div className="flex items-center justify-between h-14 px-4 md:px-6 bg-ivory/85 backdrop-blur-md border border-chocolate/10">
          <button
            type="button"
            className="label tracking-[0.16em] text-[11px] flex items-center gap-2 py-1"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            data-menu-toggle
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose size={18} /> : <IconMenu size={18} />}
            <span className="hidden sm:inline">{open ? "Cerrar" : "Menú"}</span>
          </button>

          <Link
            href="/"
            className="wordmark absolute left-1/2 -translate-x-1/2 text-[1.55rem] md:text-[1.75rem] leading-none text-chocolate hover:text-wine transition-colors"
          >
            {SITE_NAME}
          </Link>

          <div className="flex items-center gap-3 md:gap-4">
            <Link href="/favoritos" className="relative p-1" aria-label="Favoritos">
              <IconHeart size={20} filled={favs.length > 0} className={favs.length > 0 ? "text-wine" : ""} />
              {favs.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 text-[9px] leading-none text-wine">
                  {favs.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="relative p-1"
              aria-label="Abrir bolso"
              onClick={() => setCartOpen(true)}
            >
              <IconBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 text-[9px] leading-none text-wine">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ivory text-chocolate overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            data-menu-panel
          >
            <div className="min-h-dvh pt-28 md:pt-32 px-6 md:px-16 pb-16 grid md:grid-cols-12 gap-10">
              <nav className="md:col-span-7 flex flex-col gap-3 md:gap-4">
                {NAV.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={l.href}
                      className={clsx(
                        "display text-6xl md:text-8xl leading-[0.86] transition-colors hover:text-wine",
                        path === l.href || path?.startsWith(l.href + "/") ? "text-wine" : "",
                      )}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.28, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    className="display text-6xl md:text-8xl leading-[0.86] text-left hover:text-wine"
                    aria-expanded={coleccion}
                    onClick={() => setColeccion((v) => !v)}
                  >
                    Colección
                  </button>
                  <AnimatePresence>
                    {coleccion && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden mt-4 flex flex-col gap-2 pl-1"
                      >
                        {NAV_COLLECTIONS.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="editorial text-2xl md:text-3xl italic hover:text-wine"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.div>
                <motion.div
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.34, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href="/favoritos" className="display text-5xl md:text-7xl leading-[0.86] hover:text-wine">
                    Favoritos
                  </Link>
                </motion.div>
              </nav>
              <motion.aside
                className="md:col-span-4 md:col-start-9 self-end"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <p className="editorial italic text-2xl md:text-3xl leading-snug">
                  Prendas auténticas, un lookbook independiente.
                </p>
                <p className="mt-5 text-sm text-mute leading-relaxed">
                  No estamos afiliados a Alo Yoga ni a lululemon. El checkout es
                  una prueba: no se realiza ningún cobro.
                </p>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
