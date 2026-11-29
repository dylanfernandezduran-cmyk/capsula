"use client";

import { useMemo, useState, type ReactNode } from "react";
import clsx from "clsx";
import {
  BRANDS,
  CATEGORIES,
  COLOR_FAMILIES,
  colorFamily,
  products,
  uniqueColors,
} from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { IconSearch } from "@/components/icons";
import { sizesFor } from "@/lib/format";

type SizeFilter = "all" | "S-XL" | "Unitalla";
type PriceFilter = "all" | "800" | "1200" | "1500" | "1800" | "2000+";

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

  const list = useMemo(() => {
    return products.filter((p) => {
      if (brand !== "all" && p.brand !== brand) return false;
      if (cat !== "all" && p.category !== cat) return false;
      if (q.trim()) {
        const hay = `${p.name} ${p.brand} ${p.categoryLabel} ${p.desc}`.toLowerCase();
        if (!hay.includes(q.trim().toLowerCase())) return false;
      }
      if (family !== "all" && !p.colors.some((c) => colorFamily(c.n) === family)) return false;
      if (color !== "all" && !p.colors.some((c) => c.n === color)) return false;
      if (size === "Unitalla" && sizesFor(p.category)[0] !== "Unitalla") return false;
      if (size === "S-XL" && sizesFor(p.category)[0] === "Unitalla") return false;
      if (price === "800" && p.price > 800) return false;
      if (price === "1200" && (p.price < 801 || p.price > 1200)) return false;
      if (price === "1500" && (p.price < 1201 || p.price > 1500)) return false;
      if (price === "1800" && (p.price < 1501 || p.price > 1800)) return false;
      if (price === "2000+" && p.price < 2000) return false;
      return true;
    });
  }, [q, brand, cat, family, color, size, price]);

  const colorsInFamily =
    family === "all" ? uniqueColors : uniqueColors.filter((n) => colorFamily(n) === family);

  return (
    <div className="px-5 md:px-8 pb-24">
      <div className="relative mb-8 max-w-lg">
        <IconSearch className="absolute left-0 top-1/2 -translate-y-1/2 text-mute" size={18} />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar un estilo"
          className="w-full bg-transparent border-b border-line py-3 pl-8 pr-3 text-sm outline-none focus:border-ink"
        />
      </div>

      <div className="flex flex-col gap-5 mb-10">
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
          <Chip active={family === "all" && color === "all"} onClick={() => { setFamily("all"); setColor("all"); }}>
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
          <Chip active={size === "S-XL"} onClick={() => setSize("S-XL")}>
            S–XL
          </Chip>
          <Chip active={size === "Unitalla"} onClick={() => setSize("Unitalla")}>
            Unitalla
          </Chip>
        </FilterRow>
        <p className="text-[11px] text-mute -mt-2">
          Las tallas son de demostración: no hay inventario por talla. Ropa S–XL,
          gorras y accesorios Unitalla.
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

      <p className="hud tracking-[0.14em] text-mute mb-6">
        {list.length} {list.length === 1 ? "estilo" : "estilos"}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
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
  );
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <p className="hud tracking-[0.14em] text-mute w-20 shrink-0 pt-1.5">{label}</p>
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
        "h-8 px-3 hud text-[10px] tracking-[0.12em] border transition-colors",
        active ? "bg-ink text-paper border-ink" : "border-line text-ink hover:border-ink",
      )}
    >
      {children}
    </button>
  );
}
