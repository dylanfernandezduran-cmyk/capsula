"use client";

import clsx from "clsx";
import type { Colorway } from "@/lib/types";

export function ColorSwatches({
  colors,
  value,
  onChange,
  size = "md",
}: {
  colors: Colorway[];
  value?: string;
  onChange?: (name: string) => void;
  size?: "sm" | "md";
}) {
  return (
    <ul className="flex flex-wrap gap-2" role={onChange ? "listbox" : "list"}>
      {colors.map((c) => {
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
    </ul>
  );
}
