"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/context/StoreProvider";
import { IconBag, IconClose, IconHeart, IconMenu } from "./icons";
import { GenderToggle } from "./GenderToggle";
import {
  MEGA_COLLECTIONS,
  MEGA_SHOP,
  NAV_COLLECTIONS,
  SHOP_LINKS,
  SITE_NAME,
} from "@/lib/site";
import { asset } from "@/lib/paths";
import clsx from "clsx";

type Mega = "tienda" | "coleccion" | null;

export function Header() {
  const path = usePathname();
  const { cartCount, setCartOpen, favs } = useStore();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<Mega>(null);
  const [scrolled, setScrolled] = useState(false);
  const isHome = path === "/" || path === "";

  useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  useEffect(() => {
    if (mega) {
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMega(null);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [mega]);

  const onMedia = isHome && !scrolled && !mega && !open;
  const solid = !onMedia;

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50"
        data-on-media={onMedia ? "true" : "false"}
        data-solid={solid || mega || open ? "true" : "false"}
        data-menu-toggle={open ? "true" : undefined}
        onMouseLeave={() => setMega(null)}
      >
        <div className="header-bar relative flex h-16 items-center justify-between px-4 md:px-6 transition-colors duration-300">
          <div className="flex items-center gap-1 md:gap-6 min-w-[40%] md:min-w-0">
            <button
              type="button"
              className="md:hidden p-1 -ml-1"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              data-menu-toggle
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose size={20} /> : <IconMenu size={20} />}
            </button>
            <nav className="hidden md:flex items-center gap-6" aria-label="Principal">
              <MegaTrigger
                active={mega === "tienda" || path.startsWith("/tienda") || path.startsWith("/coleccion")}
                onEnter={() => setMega("tienda")}
                href="/tienda"
                label="Tienda"
              />
              <Link
                href="/pasarela"
                className={clsx(
                  "nav-link py-1 border-b",
                  path.startsWith("/pasarela") ? "border-current" : "border-transparent hover:border-current",
                )}
                onMouseEnter={() => setMega(null)}
              >
                Lookbook
              </Link>
              <MegaTrigger
                active={mega === "coleccion"}
                onEnter={() => setMega("coleccion")}
                href="/coleccion/iconos"
                label="Colección"
              />
            </nav>
          </div>

          <Link
            href="/"
            className="wordmark absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[1.05rem] md:text-[1.35rem] leading-none"
          >
            {SITE_NAME}
          </Link>

          <div className="flex items-center justify-end gap-4 min-w-[40%] md:min-w-0">
            <GenderToggle className="hidden md:flex mr-1" />
            <Link href="/favoritos" className="relative nav-link hidden sm:inline" aria-label="Favoritos">
              Favoritos
              {favs.length > 0 && (
                <span className="ml-1">({favs.length})</span>
              )}
            </Link>
            <Link href="/favoritos" className="relative p-1 sm:hidden" aria-label="Favoritos">
              <IconHeart size={18} filled={favs.length > 0} className={favs.length > 0 ? "text-wine" : ""} />
            </Link>
            <button
              type="button"
              className="relative nav-link"
              aria-label="Abrir bolso"
              onClick={() => setCartOpen(true)}
              onMouseEnter={() => setMega(null)}
            >
              Bolso{cartCount > 0 ? ` (${cartCount})` : ""}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              className="hidden md:block absolute inset-x-0 top-full bg-ivory text-chocolate border-t border-line"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <div className="grid grid-cols-12 gap-8 px-6 py-8">
                <div className="col-span-3 flex flex-col gap-2.5">
                  {(mega === "tienda" ? SHOP_LINKS : NAV_COLLECTIONS).map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="display text-[15px] tracking-[-0.03em] hover:opacity-50"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
                <div className="col-span-9 grid grid-cols-2 gap-4">
                  {(mega === "tienda" ? MEGA_SHOP : MEGA_COLLECTIONS).map((item) => (
                    <Link key={item.href} href={item.href} className="group block">
                      <div className={clsx(
                        "relative aspect-[4/5] overflow-hidden",
                        item.img.startsWith("on-") ? "bg-[#f5f5f5]" : "bg-rose-pale",
                      )}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset(`/images/${item.img}`)}
                          alt=""
                          className={clsx(
                            "h-full w-full transition-transform duration-700 group-hover:scale-[1.03]",
                            item.img.startsWith("on-") ? "object-contain p-6" : "object-cover",
                          )}
                        />
                      </div>
                      <p className="display text-sm mt-3">{item.label}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ivory text-chocolate overflow-y-auto md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-menu-panel
          >
            <div className="pt-24 px-5 pb-16 flex flex-col gap-1">
              <GenderToggle className="mb-8" />
              <Link href="/tienda" className="display text-4xl py-2">
                Tienda
              </Link>
              <Link href="/pasarela" className="display text-4xl py-2">
                Lookbook
              </Link>
              <Link href="/coleccion/iconos" className="display text-4xl py-2">
                Iconos
              </Link>
              <p className="label text-mute mt-8 mb-3">Colección</p>
              {NAV_COLLECTIONS.map((l) => (
                <Link key={l.href} href={l.href} className="display text-2xl py-1.5">
                  {l.label}
                </Link>
              ))}
              <Link href="/favoritos" className="display text-2xl py-1.5 mt-8">
                Favoritos
              </Link>
              <button
                type="button"
                className="display text-2xl py-1.5 text-left"
                onClick={() => {
                  setOpen(false);
                  setCartOpen(true);
                }}
              >
                Bolso
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MegaTrigger({
  active,
  onEnter,
  href,
  label,
}: {
  active: boolean;
  onEnter: () => void;
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "nav-link py-1 border-b",
        active ? "border-current" : "border-transparent hover:border-current",
      )}
      onMouseEnter={onEnter}
      onFocus={onEnter}
    >
      {label}
    </Link>
  );
}
