"use client";

import { useLayoutEffect, useRef } from "react";
import { asset } from "@/lib/paths";
import Link from "next/link";
import gsap from "gsap";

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
      <div className="hero-photo-frame absolute inset-0 overflow-hidden">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={asset("/images/hero-studio-mobile.avif")}
            type="image/avif"
          />
          <source
            media="(max-width: 767px)"
            srcSet={asset("/images/hero-studio-mobile.webp")}
            type="image/webp"
          />
          <source
            media="(max-width: 767px)"
            srcSet={asset("/images/hero-studio-mobile.jpg")}
            type="image/jpeg"
          />
          <source srcSet={asset("/images/hero-studio.avif")} type="image/avif" />
          <source srcSet={asset("/images/hero-studio.webp")} type="image/webp" />
          <img
            src={asset("/images/hero-studio.jpg")}
            alt=""
            className="hero-photo"
            width={2400}
            height={1600}
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div className="hero-photo-scrim absolute inset-0" />

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-5 pb-[18vh] md:pb-[16vh] text-center">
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
        <p className="hero-kicker mt-6 md:mt-8 max-w-md">
          Tus marcas favoritas. Tu mejor versión.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-8">
          <Link href="/tienda" className="hero-cta">
            Shop now
          </Link>
          <Link href="/pasarela" className="hero-cta">
            Lookbook
          </Link>
        </div>
      </div>
    </section>
  );
}
