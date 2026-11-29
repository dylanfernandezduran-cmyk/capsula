"use client";

import type { ReactNode } from "react";
import { useGender } from "@/context/GenderProvider";
import { ComingSoon } from "./ComingSoon";

export function ForWomen({ children }: { children: ReactNode }) {
  const { gender, ready } = useGender();

  if (!ready || !gender) {
    return <div className="min-h-[80vh]" aria-hidden />;
  }
  if (gender === "hombre") return <ComingSoon />;
  return <>{children}</>;
}
