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
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate/30 via-transparent to-chocolate/70" />

      <div className="relative z-10 flex h-full flex-col justify-end px-5 md:px-10 pb-16 md:pb-20">
        <div className="md:max-w-[54%] md:ml-auto md:text-right" data-reveal>
          <h1 className="display italic text-[16vw] md:text-[8.4vw] leading-[0.82]">
            Moverse con calma.
          </h1>
          <p className="editorial mt-6 md:ml-auto md:max-w-md text-lg md:text-xl text-ivory/88">
            Prendas auténticas de estudio, pensadas para el bienestar y el ritmo
            de cada día.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 md:justify-end">
            <Magnetic>
              <Link
                href="/tienda"
                className="btn-ink inline-flex h-12 items-center px-7 bg-ivory text-chocolate hover:bg-wine hover:text-ivory"
              >
                Entrar a la tienda
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/pasarela"
                className="btn-ghost inline-flex h-12 items-center px-7 border-ivory text-ivory"
              >
                El lookbook
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
