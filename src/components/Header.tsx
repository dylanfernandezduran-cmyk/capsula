"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreProvider";
import { IconBag, IconClose, IconHeart, IconMenu } from "./icons";
import clsx from "clsx";

const LINKS = [
  { href: "/tienda", label: "Tienda" },
  { href: "/pasarela", label: "Pasarela" },
  { href: "/coleccion/iconos", label: "Iconos" },
];

export function Header() {
  const path = usePathname();
  const { cartCount, setCartOpen, favs } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-ink bg-ivory/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-5 md:px-8 h-16 md:h-[4.25rem]">
        <nav className="hidden md:flex items-center gap-8 hud tracking-[0.16em] text-[11px]">
          {LINKS.map((l) => {
            const active = path === l.href || path?.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  "relative py-1 transition-opacity hover:opacity-100",
                  active ? "opacity-100" : "opacity-70",
                )}
              >
                {l.label}
                <span
                  className={clsx(
                    "absolute left-0 right-0 -bottom-1 h-px",
                    active ? "bg-ink" : "bg-transparent",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden p-1"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose size={22} /> : <IconMenu size={22} />}
        </button>

        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 hud tracking-[0.22em] text-[11px] opacity-80 hover:opacity-100"
        >
          Lookbook
        </Link>

        <div className="flex items-center gap-3 md:gap-5">
          <Link href="/favoritos" className="relative p-1" aria-label="Favoritos">
            <IconHeart size={20} filled={favs.length > 0} />
            {favs.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 text-[9px] hud leading-none">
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
              <span className="absolute -right-0.5 -top-0.5 text-[9px] hud leading-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="h-px w-full bg-line" />

      {open && (
        <div className="md:hidden bg-ivory text-ink px-5 py-8 flex flex-col gap-5">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="display text-4xl">
              {l.label}
            </Link>
          ))}
          <Link href="/favoritos" className="hud text-[11px] tracking-[0.16em]">
            Favoritos
          </Link>
          <p className="hud text-[10px] text-mute mt-4">
            Lookbook independiente · no afiliado a las marcas
          </p>
        </div>
      )}
    </header>
  );
}
