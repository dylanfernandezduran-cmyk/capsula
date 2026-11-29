"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/paths";
import Link from "next/link";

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
    <section className="relative h-dvh min-h-[640px] overflow-hidden bg-chocolate text-ivory">
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-[115%] w-full object-cover object-center"
          data-parallax="-0.12"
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
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

      <div className="relative z-10 flex h-full flex-col justify-end px-5 md:px-8 pb-10 md:pb-12">
        <div className="max-w-xl text-center md:text-left mx-auto md:mx-0" data-reveal>
          <h1 className="display text-[12vw] md:text-6xl lg:text-7xl leading-[0.9]">
            Moverse con calma
          </h1>
          <p className="editorial mt-4 md:mt-5 text-[15px] md:text-lg text-ivory/90 max-w-md mx-auto md:mx-0">
            Prendas auténticas de estudio, pensadas para el bienestar y el ritmo
            de cada día.
          </p>
          <div className="mt-6 flex flex-wrap gap-6 justify-center md:justify-start">
            <Link href="/tienda" className="nav-link border-b border-current pb-0.5">
              Tienda
            </Link>
            <Link href="/pasarela" className="nav-link border-b border-current pb-0.5">
              Lookbook
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
