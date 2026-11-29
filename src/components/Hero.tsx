"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/paths";
import Link from "next/link";
import { Magnetic } from "./Magnetic";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const v = videoRef.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      v.removeAttribute("autoplay");
      return;
    }
    const play = () => v.play().catch(() => {});
    play();
  }, []);

  return (
    <section className="relative h-dvh min-h-[640px] overflow-hidden bg-ink text-paper">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        poster={asset("/video/hero-poster.jpg")}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-hidden="true"
      >
        <source
          src={asset("/video/hero-mobile.webm")}
          type="video/webm"
          media="(max-width: 767px)"
        />
        <source
          src={asset("/video/hero-mobile.mp4")}
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source src={asset("/video/hero.webm")} type="video/webm" />
        <source src={asset("/video/hero.mp4")} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/15 to-ink/55" />

      <div className="relative z-10 flex h-full flex-col justify-end px-5 md:px-8 pb-16 md:pb-20">
        <p className="hud tracking-[0.18em] text-paper/80 mb-5">Lookbook independiente</p>
        <h1 className="display text-[18vw] md:text-[9.5vw] leading-[0.8] max-w-[12ch]">
          En sala.
        </h1>
        <p className="editorial italic mt-6 max-w-md text-lg md:text-xl text-paper/85">
          Prendas auténticas de estudio, en un registro quieto.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <Link
              href="/tienda"
              className="btn-ink inline-flex h-12 items-center px-7 bg-paper text-ink"
            >
              Ver la tienda
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/pasarela"
              className="btn-ghost inline-flex h-12 items-center px-7 border-paper text-paper"
            >
              Pasarela
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
