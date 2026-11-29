"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import {
  BRANDS,
  CATEGORIES,
  COLOR_FAMILIES,
  colorFamily,
  genderOf,
  products,
  uniqueColors,
} from "@/lib/products";
import type { Gender } from "@/lib/types";
import { useGender } from "@/context/GenderProvider";
import { ProductCard } from "@/components/ProductCard";
import { IconClose, IconSearch, IconSliders } from "@/components/icons";
import { isMxFootwear, isUsFootwear, sizesFor } from "@/lib/format";

type SizeFilter = "all" | "XS-XL" | "US-5-10" | "MX-22-29" | "Unitalla";
type PriceFilter = "all" | "800" | "1200" | "1500" | "1800" | "2000+";

function applyFilters(
  q: string,
  brand: string,
  cat: string,
  family: string,
  color: string,
  size: SizeFilter,
  price: PriceFilter,
  gender: Gender,
) {
  return products.filter((p) => {
    if (genderOf(p) !== gender) return false;
    if (brand !== "all" && p.brand !== brand) return false;
    if (cat !== "all" && p.category !== cat) return false;
    if (q.trim()) {
      const hay = `${p.name} ${p.brand} ${p.categoryLabel} ${p.desc}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    if (family !== "all" && !p.colors.some((c) => colorFamily(c.n) === family)) return false;
    if (color !== "all" && !p.colors.some((c) => c.n === color)) return false;
    if (size === "Unitalla" && sizesFor(p.category, p.brand)[0] !== "Unitalla") return false;
    if (size === "XS-XL" && (sizesFor(p.category, p.brand)[0] === "Unitalla" || isUsFootwear(p.category, p.brand) || isMxFootwear(p.category, p.brand))) return false;
    if (size === "US-5-10" && !isUsFootwear(p.category, p.brand)) return false;
    if (size === "MX-22-29" && !isMxFootwear(p.category, p.brand)) return false;
    if (price === "800" && p.price > 800) return false;
    if (price === "1200" && (p.price < 801 || p.price > 1200)) return false;
    if (price === "1500" && (p.price < 1201 || p.price > 1500)) return false;
    if (price === "1800" && (p.price < 1501 || p.price > 1800)) return false;
    if (price === "2000+" && p.price < 2000) return false;
    return true;
  });
}

function activeCount(
  q: string,
  brand: string,
  cat: string,
  family: string,
  color: string,
  size: SizeFilter,
  price: PriceFilter,
) {
  let n = 0;
  if (q.trim()) n += 1;
  if (brand !== "all") n += 1;
  if (cat !== "all") n += 1;
  if (family !== "all" || color !== "all") n += 1;
  if (size !== "all") n += 1;
  if (price !== "all") n += 1;
  return n;
}

export function CatalogClient({
  initialBrand,
  initialCategory,
}: {
  initialBrand?: string;
  initialCategory?: string;
}) {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState(initialBrand ?? "all");
  const [cat, setCat] = useState(initialCategory ?? "all");
  const [family, setFamily] = useState("all");
  const [color, setColor] = useState("all");
  const [size, setSize] = useState<SizeFilter>("all");
  const [price, setPrice] = useState<PriceFilter>("all");
  const [open, setOpen] = useState(false);

  const { gender } = useGender();

  const list = useMemo(
    () => applyFilters(q, brand, cat, family, color, size, price, gender ?? "mujer"),
    [q, brand, cat, family, color, size, price, gender],
  );

  const facetCount = activeCount("", brand, cat, family, color, size, price);

  const colorsInFamily =
    family === "all" ? uniqueColors : uniqueColors.filter((n) => colorFamily(n) === family);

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

  function clearFacets() {
    setBrand(initialBrand ?? "all");
    setCat(initialCategory ?? "all");
    setFamily("all");
    setColor("all");
    setSize("all");
    setPrice("all");
  }

  const filters = (
    <div className="flex flex-col gap-5">
      <FilterRow label="Marca">
        <Chip active={brand === "all"} onClick={() => setBrand("all")}>
          Todas
        </Chip>
        {BRANDS.map((b) => (
          <Chip key={b} active={brand === b} onClick={() => setBrand(b)}>
            {b}
          </Chip>
        ))}
      </FilterRow>

      <FilterRow label="Categoría">
        <Chip active={cat === "all"} onClick={() => setCat("all")}>
          Todas
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </Chip>
        ))}
      </FilterRow>

      <FilterRow label="Color">
        <Chip
          active={family === "all" && color === "all"}
          onClick={() => {
            setFamily("all");
            setColor("all");
          }}
        >
          Todos
        </Chip>
        {COLOR_FAMILIES.map((f) => (
          <Chip
            key={f}
            active={family === f && color === "all"}
            onClick={() => {
              setFamily(f);
              setColor("all");
            }}
          >
            {f}
          </Chip>
        ))}
      </FilterRow>

      {family !== "all" && (
        <FilterRow label="Tono">
          <Chip active={color === "all"} onClick={() => setColor("all")}>
            Todos en {family}
          </Chip>
          {colorsInFamily.map((n) => (
            <Chip key={n} active={color === n} onClick={() => setColor(n)}>
              {n}
            </Chip>
          ))}
        </FilterRow>
      )}

      <FilterRow label="Talla">
        <Chip active={size === "all"} onClick={() => setSize("all")}>
          Todas
        </Chip>
        <Chip active={size === "XS-XL"} onClick={() => setSize("XS-XL")}>
          XS–XL
        </Chip>
        <Chip active={size === "US-5-10"} onClick={() => setSize("US-5-10")}>
          US 5–10
        </Chip>
        <Chip active={size === "MX-22-29"} onClick={() => setSize("MX-22-29")}>
          Talla MX
        </Chip>
        <Chip active={size === "Unitalla"} onClick={() => setSize("Unitalla")}>
          Unitalla
        </Chip>
      </FilterRow>
      <p className="text-[11px] text-mute -mt-2">
        Las tallas son de demostración: no hay inventario por talla. Ropa XS–XL,
        UGG talla MX 22–29, tenis US 5–10, gorras y accesorios Unitalla.
      </p>

      <FilterRow label="Precio">
        <Chip active={price === "all"} onClick={() => setPrice("all")}>
          Todos
        </Chip>
        <Chip active={price === "800"} onClick={() => setPrice("800")}>
          $800
        </Chip>
        <Chip active={price === "1200"} onClick={() => setPrice("1200")}>
          $1,200
        </Chip>
        <Chip active={price === "1500"} onClick={() => setPrice("1500")}>
          $1,500
        </Chip>
        <Chip active={price === "1800"} onClick={() => setPrice("1800")}>
          $1,800
        </Chip>
        <Chip active={price === "2000+"} onClick={() => setPrice("2000+")}>
          $2,000+
        </Chip>
      </FilterRow>
    </div>
  );

  const search = (
    <div className="relative max-w-lg">
      <IconSearch className="absolute left-0 top-1/2 -translate-y-1/2 text-mute" size={18} />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar un estilo"
        className="w-full bg-transparent border-b border-line py-3 pl-8 pr-3 text-sm outline-none focus:border-chocolate"
      />
    </div>
  );

  const countLabel = `${list.length} ${list.length === 1 ? "estilo" : "estilos"}`;

  return (
    <div className="px-5 md:px-8 pb-24">
      <div>
        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="filtros-sheet"
              onClick={() => setOpen(true)}
              className="nav-link flex items-center gap-2 h-10 px-3 border border-line hover:border-chocolate transition-colors"
            >
              <IconSliders size={16} />
              Filtrar
              {facetCount > 0 && (
                <span className="tabular-nums">({facetCount})</span>
              )}
            </button>
            <p className="text-sm text-mute">{countLabel}</p>
          </div>

          <div className="mb-6 max-w-lg">{search}</div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-10 md:gap-y-12">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 8} />
            ))}
          </div>

          {list.length === 0 && (
            <p className="editorial text-2xl text-mute py-20">
              No hay estilos con esos filtros.
            </p>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Cerrar filtros"
              className="fixed inset-0 z-[60] bg-chocolate/25"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="filtros-sheet"
              role="dialog"
              aria-label="Filtros"
              className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[86dvh] flex-col bg-ivory text-chocolate md:inset-y-0 md:left-auto md:right-0 md:bottom-auto md:max-h-none md:h-dvh md:w-full md:max-w-md"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36 }}
            >
              <div className="flex flex-col items-center pt-3">
                <span className="block h-px w-8 bg-chocolate/25" aria-hidden />
              </div>
              <div className="flex items-center justify-between px-5 h-14 border-b border-line">
                <p className="display text-2xl">Filtros</p>
                <div className="flex items-center gap-4">
                  {facetCount > 0 && (
                    <button
                      type="button"
                      onClick={clearFacets}
                      className="label tracking-[0.14em] text-[11px] text-mute hover:text-wine"
                    >
                      Limpiar
                    </button>
                  )}
                  <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar">
                    <IconClose />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6">{filters}</div>
              <div className="border-t border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-ink flex h-12 w-full items-center justify-center"
                >
                  Ver {countLabel}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 md:flex-row md:gap-4">
      <p className="label text-mute md:w-20 shrink-0 md:pt-1.5">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "h-8 px-3 text-[11px] tracking-[0.08em] border transition-colors",
        active ? "bg-chocolate text-ivory border-chocolate" : "border-line text-chocolate hover:border-chocolate",
      )}
    >
      {children}
    </button>
  );
}
