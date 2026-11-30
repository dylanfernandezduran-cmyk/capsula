"use client";

/*
  Editorial gate photos: house studio shots (clothes first).
  Art direction: vertical crops on mobile (stacked 50/50), horizontal on desktop
  (side-by-side; object-position keeps each person centered in their half).
*/

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useGender } from "@/context/GenderProvider";
import { asset } from "@/lib/paths";
import { SITE_NAME } from "@/lib/site";
import type { Gender } from "@/lib/types";

const PANELS: {
  gender: Gender;
  label: string;
  kicker: string;
  position: string;
}[] = [
  { gender: "mujer", label: "Mujer", kicker: "Ir a", position: "object-[center_58%] md:object-[52%_center]" },
  { gender: "hombre", label: "Hombre", kicker: "Ir a", position: "object-[center_76%] md:object-[48%_center]" },
];

export function GenderGate() {
  const { gender, ready, setGender } = useGender();
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!ready || gender) return;
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wordmark = root.querySelector("[data-gate-wordmark]");
    const photos = root.querySelectorAll("[data-gate-photo]");
    const copy = root.querySelectorAll("[data-gate-copy]");

    if (reduce) {
      gsap.set([wordmark, photos, copy], { opacity: 1, y: 0, yPercent: 0, scale: 1, clearProps: "clipPath" });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(wordmark, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.8 }, 0.15);
      tl.fromTo(
        photos,
        { scale: 1.18, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 1.35, stagger: 0.12, ease: "power2.out" },
        0,
      );
      tl.fromTo(
        copy,
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
        0.45,
      );
    }, root);

    return () => {
      ctx.revert();
    };
  }, [ready, gender]);

  if (ready && gender) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] bg-[#7c7878] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Elegir vestidor"
    >
      {ready ? (
        <>
          <p
            data-gate-wordmark
            className="pointer-events-none absolute top-0 left-0 right-0 z-20 pt-[max(1.15rem,env(safe-area-inset-top))] text-center wordmark text-[1.05rem] md:text-[1.35rem] tracking-[0.18em] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.45)]"
          >
            {SITE_NAME}
          </p>

          <div className="flex h-full flex-col md:flex-row">
            {PANELS.map((panel) => (
              <button
                key={panel.gender}
                type="button"
                className="group relative min-h-0 flex-1 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
                onClick={() => setGender(panel.gender)}
                aria-label={`Ir a ${panel.label}`}
              >
                <div data-gate-photo className="absolute inset-0 h-full w-full will-change-transform">
                  <GatePicture name={panel.gender} className={panel.position} />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.16)_38%,transparent_58%),linear-gradient(to_bottom,rgba(0,0,0,0.34)_0%,transparent_22%)]"
                  aria-hidden
                />
                <span className="relative z-10 flex h-full flex-col items-center justify-end px-5 pb-8 md:pb-[11%]">
                  <span className="overflow-hidden">
                    <span
                      data-gate-copy
                      className="block label text-[11px] md:text-xs tracking-[0.28em] text-white/85"
                    >
                      {panel.kicker}
                    </span>
                  </span>
                  <span className="overflow-hidden mt-1.5 md:mt-2">
                    <span
                      data-gate-copy
                      className="block font-[family-name:var(--font-condensed)] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] text-[24vw] md:text-[9vw] text-white"
                    >
                      {panel.label}
                    </span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function GatePicture({ name, className }: { name: Gender; className: string }) {
  const src = (art: "v" | "h", ext: "avif" | "webp" | "jpg", w?: number) =>
    asset(w ? `/images/gate-${name}-${art}-${w}.${ext}` : `/images/gate-${name}-${art}.jpg`);

  return (
    <picture>
      <source
        media="(min-width: 768px)"
        type="image/avif"
        srcSet={`${src("h", "avif", 800)} 800w, ${src("h", "avif", 1600)} 1600w`}
        sizes="1600px"
      />
      <source
        media="(min-width: 768px)"
        type="image/webp"
        srcSet={`${src("h", "webp", 800)} 800w, ${src("h", "webp", 1600)} 1600w`}
        sizes="1600px"
      />
      <source media="(min-width: 768px)" type="image/jpeg" srcSet={src("h", "jpg")} sizes="1600px" />
      <source
        type="image/avif"
        srcSet={`${src("v", "avif", 800)} 800w, ${src("v", "avif", 1024)} 1024w`}
        sizes="100vw"
      />
      <source
        type="image/webp"
        srcSet={`${src("v", "webp", 800)} 800w, ${src("v", "webp", 1024)} 1024w`}
        sizes="100vw"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src("v", "jpg")}
        alt=""
        width={1024}
        height={1536}
        decoding="async"
        fetchPriority="high"
        aria-hidden="true"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-110 motion-safe:group-active:scale-110 motion-reduce:transform-none ${className}`}
      />
    </picture>
  );
}
