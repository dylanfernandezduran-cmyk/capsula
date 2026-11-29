"use client";

import clsx from "clsx";
import { useGender } from "@/context/GenderProvider";
import type { Gender } from "@/lib/types";

export function GenderToggle({ className }: { className?: string }) {
  const { gender, setGender } = useGender();
  if (!gender) return null;

  return (
    <div className={clsx("flex items-center gap-2 label", className)} role="group" aria-label="Vestidor">
      <Choice current={gender} value="mujer" onSelect={setGender}>
        Mujer
      </Choice>
      <span aria-hidden className="text-mute/50">
        /
      </span>
      <Choice current={gender} value="hombre" onSelect={setGender}>
        Hombre
      </Choice>
    </div>
  );
}

function Choice({
  current,
  value,
  onSelect,
  children,
}: {
  current: Gender;
  value: Gender;
  onSelect: (value: Gender) => void;
  children: string;
}) {
  const active = current === value;
  return (
    <button
      type="button"
      aria-pressed={active}
      className={clsx(
        "transition-opacity",
        active ? "text-chocolate" : "text-mute hover:text-chocolate hover:opacity-80",
      )}
      onClick={() => onSelect(value)}
    >
      {children}
    </button>
  );
}
