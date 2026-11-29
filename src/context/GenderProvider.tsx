"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Gender } from "@/lib/types";

const KEY = "iconic:gender";

type GenderStore = {
  gender: Gender | null;
  ready: boolean;
  setGender: (gender: Gender) => void;
};

const Ctx = createContext<GenderStore | null>(null);

export function GenderProvider({ children }: { children: ReactNode }) {
  const [gender, setGenderState] = useState<Gender | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw === "mujer" || raw === "hombre") setGenderState(raw);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const setGender = useCallback((next: Gender) => {
    setGenderState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ gender, ready, setGender }), [gender, ready, setGender]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useGender(): GenderStore {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGender must be used within GenderProvider");
  return ctx;
}
