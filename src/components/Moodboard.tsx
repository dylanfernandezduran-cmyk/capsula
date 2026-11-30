"use client";

import { useRef } from "react";
import Link from "next/link";
import { productImage } from "@/lib/paths";
import { LOOKS } from "@/lib/looks";

export function Moodboard() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; scroll: number; down: boolean }>({
    startX: 0,
    scroll: 0,
    down: false,
  });

  function onDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    drag.current = { startX: e.clientX, scroll: el.scrollLeft, down: true };
    el.setPointerCapture(e.pointerId);
  }
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !drag.current.down) return;
    el.scrollLeft = drag.current.scroll - (e.clientX - drag.current.startX);
  }
  function onUp(e: React.PointerEvent<HTMLDivElement>) {
    drag.current.down = false;
    try {
      ref.current?.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
  }

  return (
    <section className="py-10 md:py-16">
      <div className="px-5 md:px-8 flex items-end justify-between mb-6">
        <h2 className="display text-2xl md:text-3xl">Cuaderno de looks</h2>
        <Link href="/pasarela" className="nav-link border-b border-current pb-0.5">
          Lookbook
        </Link>
      </div>
      <div
        ref={ref}
        className="flex gap-3 overflow-x-auto rail px-5 md:px-8 cursor-grab active:cursor-grabbing select-none"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {LOOKS.map((look) => (
          <Link
            key={look.id}
            href="/pasarela"
            className="shrink-0 w-[70vw] sm:w-[40vw] md:w-[28vw] block"
            draggable={false}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-rose-pale pointer-events-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={productImage(look.image)}
                alt=""
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
            <p className="display text-lg mt-3">{look.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
