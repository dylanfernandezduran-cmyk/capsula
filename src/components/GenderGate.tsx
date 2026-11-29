"use client";

import { useGender } from "@/context/GenderProvider";
import { SITE_NAME } from "@/lib/site";

export function GenderGate() {
  const { gender, ready, setGender } = useGender();

  if (ready && gender) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-ivory text-chocolate flex flex-col items-center justify-center px-8"
      role="dialog"
      aria-modal="true"
      aria-label="Elegir vestidor"
    >
      {ready ? (
        <>
          <p className="wordmark text-[1.15rem] md:text-[1.4rem] leading-none">{SITE_NAME}</p>
          <p className="label text-mute mt-10">Elige tu vestidor</p>
          <div className="mt-10 flex flex-col items-center gap-7 md:mt-14 md:gap-10">
            <button
              type="button"
              className="display text-4xl md:text-6xl leading-none hover:opacity-50 transition-opacity"
              onClick={() => setGender("mujer")}
            >
              Mujer
            </button>
            <button
              type="button"
              className="display text-4xl md:text-6xl leading-none hover:opacity-50 transition-opacity"
              onClick={() => setGender("hombre")}
            >
              Hombre
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
