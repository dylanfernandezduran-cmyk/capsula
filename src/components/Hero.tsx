"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { asset } from "@/lib/paths";

/**
 * Portada de campaña: tres fotografías oficiales con prendas del catálogo,
 * con corrección de color común (tono cálido, negros mate) en public/images/hero-campana-*.webp.
 * En celular se muestra una foto propia a la medida del iPhone. Cada panel lleva a su ficha.
 */
const PANELS = [
  {
    img: "/images/hero-campana-1.webp",
    href: "/producto/airbrush-low-rise-7-8-legging",
    label: "Airbrush Low-Rise 7/8 Legging",
    pos: "object-[45%_20%]",
    mobile: false,
  },
  {
    img: "/images/hero-campana-2.webp",
    href: "/producto/alo-softsculpt-precision-bra",
    label: "ALO Softsculpt Precision Bra",
    pos: "object-[50%_15%]",
    mobile: false,
  },
  {
    img: "/images/hero-campana-3.webp",
    href: "/producto/conjunto-softsculpt-precision?color=Espresso",
    label: "Conjunto Softsculpt Precision",
    pos: "object-[72%_20%]",
    mobile: false,
  },
] as const;

export function Hero() {
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = line1Ref.current;
    const b = line2Ref.current;
    if (!a || !b) return;

    if (reduce) {
      gsap.set([a, b], { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [a, b],
        { y: 0, yPercent: 100 },
        {
          y: 0,
          yPercent: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          overwrite: true,
          immediateRender: true,
        },
      );
    });
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="relative h-dvh min-h-[640px] overflow-hidden bg-chocolate text-[#FAF9F6]">
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3">
        {/* Celular: foto a la medida del iPhone (1170×2532) */}
        <Link
          href="/producto/gymshark-everyday-seamless-shelf-tank?color=Black"
          aria-label="Ver Everyday Seamless Shelf Tank"
          className="relative overflow-hidden block md:hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/hero-movil.webp")}
            alt="Everyday Seamless Shelf Tank"
            width={1170}
            height={2532}
            className="hero-panel-img absolute inset-0 h-full w-full object-cover object-[50%_15%]"
            fetchPriority="high"
            decoding="async"
          />
        </Link>
        {PANELS.map((p, i) => (
          <Link
            key={p.img}
            href={p.href}
            aria-label={`Ver ${p.label}`}
            className={`hero-panel relative overflow-hidden ${p.mobile ? "block" : "hidden md:block"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(p.img)}
              alt={p.label}
              className={`hero-panel-img absolute inset-0 h-full w-full object-cover ${p.pos}`}
              loading={i === 1 ? "eager" : "lazy"}
              decoding="async"
            />
          </Link>
        ))}
      </div>
      <div className="hero-photo-scrim pointer-events-none absolute inset-0" />

      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-5 pb-[12vh] md:pb-[10vh] text-center">
        <h1 className="flex flex-col items-center text-[#FAF9F6]">
          <span className="overflow-hidden block">
            <span ref={line1Ref} className="hero-line-1 block">
              Made to be
            </span>
          </span>
          <span className="overflow-hidden block -mt-1 md:-mt-2">
            <span ref={line2Ref} className="hero-line-2 block">
              Iconic.
            </span>
          </span>
        </h1>
        <p className="hero-kicker mt-5 md:mt-6 max-w-md">
          Tus marcas favoritas. Tu mejor versión.
        </p>
        <div className="pointer-events-auto mt-7 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <Link href="/tienda" className="hero-btn hero-btn-solid">
            Comprar
          </Link>
          <Link href="/pasarela" className="hero-btn hero-btn-ghost">
            Ver lookbook
          </Link>
        </div>
      </div>
    </section>
  );
}
