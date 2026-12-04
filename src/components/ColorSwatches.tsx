"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import type { Colorway } from "@/lib/types";

const MAX_VISIBLE = 6;

export function ColorSwatches({
  colors,
  value,
  onChange,
  size = "md",
  moreHref,
}: {
  colors: Colorway[];
  value?: string;
  onChange?: (name: string) => void;
  size?: "sm" | "md";
  moreHref?: string;
}) {
  const overflow = Math.max(0, colors.length - MAX_VISIBLE);
  const selectedHidden = Boolean(
    overflow > 0 && value && !colors.slice(0, MAX_VISIBLE).some((c) => c.n === value),
  );
  const [expanded, setExpanded] = useState(selectedHidden);
  const showAll = expanded || overflow === 0;
  const visible = showAll ? colors : colors.slice(0, MAX_VISIBLE);

  const moreLabel = `${overflow} ${overflow === 1 ? "color más" : "colores más"}`;

  const overflowClass = clsx(
    "inline-flex items-center justify-center rounded-full border border-chocolate/25 bg-ivory text-chocolate font-medium leading-none tabular-nums tracking-tight",
    "transition-transform hover:border-chocolate/50",
    size === "sm" ? "h-5 min-w-5 px-1 text-[9px]" : "h-7 min-w-7 px-1.5 text-[11px]",
  );

  return (
    <ul className="flex flex-wrap items-center gap-1.5 md:gap-2" role={onChange ? "listbox" : "list"}>
      {visible.map((c) => {
        const active = value === c.n;
        return (
          <li key={c.n}>
            <button
              type="button"
              role={onChange ? "option" : undefined}
              aria-selected={onChange ? active : undefined}
              aria-label={c.n}
              title={c.n}
              disabled={!onChange}
              onClick={() => onChange?.(c.n)}
              className={clsx(
                "rounded-full border transition-transform",
                size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5",
                active ? "border-chocolate scale-110" : "border-chocolate/25",
              )}
              style={{ background: c.hex }}
            />
          </li>
        );
      })}
      {!showAll && overflow > 0 && (
        <li>
          {moreHref ? (
            <Link
              href={moreHref}
              aria-label={moreLabel}
              title={moreLabel}
              className={overflowClass}
            >
              +{overflow}
            </Link>
          ) : (
            <button
              type="button"
              aria-label={`Mostrar ${moreLabel}`}
              aria-expanded={false}
              title={moreLabel}
              onClick={() => setExpanded(true)}
              className={overflowClass}
            >
              +{overflow}
            </button>
          )}
        </li>
      )}
    </ul>
  );
}
