"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StoreProvider } from "@/context/StoreProvider";
import { GenderProvider } from "@/context/GenderProvider";

function MotionRoot({ children }: { children: ReactNode }) {
  const path = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const curtain = document.querySelector<HTMLElement>(".route-curtain");

    if (reduce) {
      document.querySelectorAll(".reveal-media").forEach((el) => el.classList.add("is-in"));
      if (curtain) gsap.set(curtain, { yPercent: -100 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    if (curtain) {
      const tl = gsap.timeline();
      tl.set(curtain, { yPercent: 0 })
        .to(curtain, { yPercent: -100, duration: 0.7, ease: "power3.inOut", delay: 0.05 });
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      smoothWheel: true,
    });
    document.documentElement.classList.add("lenis");

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>(".reveal-media").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => el.classList.add("is-in"),
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.15);
        gsap.to(el, {
          yPercent: speed * 100,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 400);

    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(rafId);
      ctx.revert();
      document.documentElement.classList.remove("lenis");
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [path]);

  return (
    <>
      <div className="route-curtain" aria-hidden="true" />
      {children}
    </>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <GenderProvider>
        <MotionRoot>{children}</MotionRoot>
      </GenderProvider>
    </StoreProvider>
  );
}
