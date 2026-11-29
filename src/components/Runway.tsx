"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import clsx from "clsx";
import { LOOKS, type Look } from "@/lib/looks";
import { getProduct } from "@/lib/products";
import { asset } from "@/lib/paths";
import { money, sizesFor } from "@/lib/format";
import { useStore } from "@/context/StoreProvider";
import { IconArrow, IconArrowLeft, IconClose, IconPause, IconPlay, IconPlus } from "./icons";
import Link from "next/link";
import type { Product } from "@/lib/types";

type Mode = "stage" | "look";

function reduced() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Runway({ standalone = false }: { standalone?: boolean }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>("stage");
  const [zoom, setZoom] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const look = LOOKS[index];
  const { addToCart, addMany } = useStore();

  const pieces = useMemo(() => {
    return look.pins
      .map((pin) => {
        const product = getProduct(pin.productId);
        if (!product) return null;
        return { pin, product };
      })
      .filter(Boolean) as { pin: (typeof look.pins)[number]; product: Product }[];
  }, [look]);

  const [sizes, setSizes] = useState<Record<string, string>>({});

  useEffect(() => {
    setSizes((prev) => {
      const next = { ...prev };
      for (const { product } of pieces) {
        if (!next[product.id]) next[product.id] = sizesFor(product.category)[0];
      }
      return next;
    });
  }, [pieces]);

  const go = useCallback((dir: number) => {
    setZoom(null);
    setIndex((i) => (i + dir + LOOKS.length) % LOOKS.length);
  }, []);

  const enterLook = useCallback((i?: number) => {
    if (typeof i === "number") setIndex(i);
    setMode("look");
    setZoom(null);
    setPlaying(false);
  }, []);

  const exitLook = useCallback(() => {
    setZoom(null);
    setMode("stage");
  }, []);

  useEffect(() => {
    if (!playing || mode !== "stage" || reduced()) return;
    const t = window.setInterval(() => go(1), 5600);
    return () => window.clearInterval(t);
  }, [playing, mode, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") {
        if (zoom !== null) setZoom(null);
        else if (mode === "look") exitLook();
      }
      if (e.key === "Enter" && mode === "stage") enterLook();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, zoom, mode, exitLook, enterLook]);

  const scale = zoom === null ? 1 : 2.15;
  const pin = zoom !== null ? look.pins[zoom] : null;
  const origin = pin ? `${pin.x}% ${pin.y}%` : "50% 50%";
  const lookTotal = pieces.reduce((n, { product }) => n + product.price, 0);
  const frameRef = useRef<HTMLDivElement>(null);
  const zoomProduct = pin ? getProduct(pin.productId) : undefined;

  function addPiece(product: Product, color: string) {
    addToCart({
      id: product.id,
      color,
      size: sizes[product.id] ?? sizesFor(product.category)[0],
      qty: 1,
    });
  }

  function addLook() {
    addMany(
      pieces.map(({ product, pin }) => ({
        id: product.id,
        color: pin.color,
        size: sizes[product.id] ?? sizesFor(product.category)[0],
        qty: 1,
      })),
    );
  }

  return (
    <section
      id="pasarela"
      className={clsx("bg-ivory", standalone ? (mode === "look" ? "pt-24 md:pt-[5.75rem] pb-0" : "pt-32 md:pt-36 pb-0") : "py-0")}
    >
      {!standalone && (
        <div className="px-5 md:px-10 pt-20 md:pt-28 pb-10 md:grid md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-7">
            <p className="label text-mute">Shop the look</p>
            <h2 className="display italic text-5xl md:text-7xl mt-3">El lookbook.</h2>
          </div>
          <div className="md:col-span-5 mt-4 md:mt-0 md:text-right">
            <p className="editorial italic text-mute">
              Seis composiciones con fotografía oficial. Entra y señala una prenda.
            </p>
            <Link href="/pasarela" className="inline-block mt-4 label tracking-[0.16em] hover:text-wine">
              Abrir el lookbook
            </Link>
          </div>
        </div>
      )}

      {standalone && mode !== "look" && (
        <div className="px-5 md:px-10 pb-8">
          <p className="label text-mute">Shop the look</p>
          <h1 className="display italic text-6xl md:text-8xl mt-3">El lookbook.</h1>
          <p className="editorial italic mt-4 text-mute max-w-xl">
            Seis composiciones con fotografía oficial. Entra y señala una prenda
            para verla de cerca.
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)] gap-0 lg:gap-0">
        <div
          className={clsx(
            "relative overflow-hidden bg-rose-pale/50 text-chocolate",
            standalone ? (mode === "look" ? "min-h-[70vh] lg:min-h-[calc(100dvh-5.75rem)]" : "min-h-[70vh] lg:min-h-[calc(100dvh-11rem)]") : "min-h-[72vh] lg:min-h-[82vh]",
          )}
          onClick={() => {
            if (mode === "look" && zoom !== null) setZoom(null);
          }}
        >
          {mode === "stage" && (
            <>
              <button
                type="button"
                aria-label={`Entrar al look ${look.name}`}
                onClick={() => enterLook()}
                className="absolute inset-0 z-10"
              >
                <LookSpread look={look} />
              </button>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 md:p-10 bg-gradient-to-t from-ivory/90 via-ivory/40 to-transparent">
                <p className="label text-mute">Look {index + 1} de {LOOKS.length}</p>
                <p className="display italic text-5xl md:text-7xl mt-2">{look.name}</p>
                <p className="editorial italic mt-2 text-chocolate/80 max-w-md">{look.dek}</p>
              </div>
            </>
          )}

          {mode === "look" && (
            <div className="absolute inset-0 flex flex-col">
              <div className="relative z-20 flex items-start justify-between p-5 md:p-8 pointer-events-none">
                <div>
                  <p className="label text-mute">En el look</p>
                  <p className="display italic text-4xl md:text-6xl mt-1">{look.name}</p>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar look"
                  onClick={(e) => {
                    e.stopPropagation();
                    exitLook();
                  }}
                  className="pointer-events-auto grid h-11 w-11 place-items-center border border-chocolate/20 bg-ivory/80"
                >
                  <IconClose size={18} />
                </button>
              </div>

              <div ref={frameRef} className="relative flex-1 overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: origin,
                    transition: reduced()
                      ? "none"
                      : "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <LookSpread look={look} cover />
                  {look.pins.map((p, i) => {
                    const product = getProduct(p.productId);
                    const active = zoom === i;
                    return (
                      <button
                        key={p.productId}
                        type="button"
                        aria-label={product?.name ?? `Prenda ${i + 1}`}
                        className={clsx("spot absolute -translate-x-1/2 -translate-y-1/2 z-10", active && "is-active")}
                        style={{ left: `${p.x}%`, top: `${p.y}%` }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoom(active ? null : i);
                        }}
                      >
                        <span className="sr-only">{i + 1}</span>
                      </button>
                    );
                  })}
                </div>
                {pin && zoomProduct && (
                  <>
                    <HotspotTip
                      name={zoomProduct.name}
                      x={pin.x}
                      y={pin.y}
                      containerRef={frameRef}
                    />
                    <div
                      className="md:hidden absolute inset-x-3 z-20 bg-ivory border border-chocolate/10 px-4 py-3"
                      style={{ bottom: "0.25rem" }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <p className="label text-mute">{pin.color}</p>
                      <Link
                        href={`/producto/${zoomProduct.id}`}
                        className="editorial italic text-xl leading-snug mt-1 block hover:text-wine"
                      >
                        {zoomProduct.name}
                      </Link>
                      <p className="text-sm mt-1">{money(zoomProduct.price)}</p>
                    </div>
                  </>
                )}
              </div>

              <p className="relative z-10 px-5 pb-20 pt-3 text-center text-xs text-mute">
                {zoom === null ? "Señala un punto para ver la prenda" : "Toca a un lado para alejar"}
              </p>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-3 px-4 md:px-6 py-3 bg-ivory/90 backdrop-blur-sm border-t border-line">
            <button type="button" aria-label="Look anterior" onClick={() => go(-1)} className="p-1">
              <IconArrowLeft size={18} />
            </button>
            <ol className="flex flex-1 items-center gap-5 overflow-x-auto rail text-[12px]">
              {LOOKS.map((l, i) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    className={clsx(
                      "editorial italic text-lg md:text-xl pb-0.5 border-b",
                      i === index ? "border-wine text-wine" : "border-transparent text-mute",
                    )}
                  >
                    {l.name}
                  </button>
                </li>
              ))}
            </ol>
            {mode === "stage" && (
              <button
                type="button"
                aria-label={playing ? "Pausar" : "Reproducir"}
                onClick={() => setPlaying((v) => !v)}
                className="p-1"
              >
                {playing ? <IconPause size={16} /> : <IconPlay size={16} />}
              </button>
            )}
            <button type="button" aria-label="Look siguiente" onClick={() => go(1)} className="p-1">
              <IconArrow size={18} />
            </button>
          </div>
        </div>

        <aside className="bg-paper border-t lg:border-t-0 lg:border-l border-line flex flex-col min-h-[320px]">
          <div className="px-6 py-6 border-b border-line">
            <p className="label text-mute">En este look</p>
            <p className="editorial italic text-xl mt-2">{look.dek}</p>
          </div>
          <ul className="flex-1 divide-y divide-line">
            {pieces.map(({ pin, product }) => {
              const way = product.colors.find((c) => c.n === pin.color) ?? product.colors[0];
              const img = way?.imgs[0];
              const opts = sizesFor(product.category);
              return (
                <li key={product.id} className="flex items-center gap-3 px-5 py-4">
                  <Link
                    href={`/producto/${product.id}`}
                    className="relative h-20 w-16 shrink-0 overflow-hidden bg-rose-pale/40"
                  >
                    {img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset(`/images/${img}`)}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-mute">{pin.color}</p>
                    <Link href={`/producto/${product.id}`} className="block text-sm leading-snug mt-0.5">
                      {product.name}
                    </Link>
                    <p className="text-sm mt-1">{money(product.price)}</p>
                    <label className="mt-2 flex items-center gap-2 text-[11px] text-mute">
                      Talla
                      <select
                        className="bg-transparent border-b border-line text-chocolate"
                        value={sizes[product.id] ?? opts[0]}
                        onChange={(e) =>
                          setSizes((s) => ({ ...s, [product.id]: e.target.value }))
                        }
                      >
                        {opts.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <button
                    type="button"
                    aria-label={`Añadir ${product.name}`}
                    className="grid h-9 w-9 place-items-center border border-line shrink-0 hover:border-wine hover:text-wine"
                    onClick={() => addPiece(product, pin.color)}
                  >
                    <IconPlus size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto border-t border-line px-5 py-5">
            <div className="flex items-end justify-between gap-3 mb-3">
              <div>
                <p className="text-sm">Añadir el look</p>
                <p className="text-[11px] text-mute leading-relaxed max-w-[16rem]">
                  Suma de las prendas identificadas, al precio listado. Sin descuento.
                </p>
              </div>
              <p className="text-sm shrink-0">{money(lookTotal)}</p>
            </div>
            <button type="button" onClick={addLook} className="btn-ink flex h-12 w-full items-center justify-center gap-2">
              Añadir el look al bolso
              <IconArrow size={16} />
            </button>
            {mode === "stage" && (
              <button
                type="button"
                onClick={() => enterLook()}
                className="mt-3 w-full label tracking-[0.14em] text-[11px] text-mute hover:text-wine"
              >
                Entrar al look
              </button>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}


function HotspotTip({
  name,
  x,
  y,
  containerRef,
}: {
  name: string;
  x: number;
  y: number;
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  const tipRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({
    left: `${x}%`,
    top: `${y}%`,
    opacity: 0,
  });

  useLayoutEffect(() => {
    const box = containerRef.current;
    const tip = tipRef.current;
    if (!box || !tip) return;

    const place = () => {
      const br = box.getBoundingClientRect();
      const tw = tip.offsetWidth;
      const th = tip.offsetHeight;
      const pad = 12;
      const gap = 16;
      const pinX = (x / 100) * br.width;
      const pinY = (y / 100) * br.height;

      let left = pinX + gap;
      let top = pinY - th / 2;
      if (left + tw > br.width - pad) {
        left = pinX - gap - tw;
      }
      if (left < pad || left + tw > br.width - pad) {
        left = Math.min(Math.max(pinX - tw / 2, pad), Math.max(pad, br.width - tw - pad));
        const below = pinY + gap;
        const above = pinY - gap - th;
        if (below + th <= br.height - pad) top = below;
        else if (above >= pad) top = above;
        else top = Math.min(Math.max(pinY - th / 2, pad), Math.max(pad, br.height - th - pad));
      } else {
        top = Math.min(Math.max(top, pad), Math.max(pad, br.height - th - pad));
      }

      setStyle({ left, top, opacity: 1 });
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    return () => ro.disconnect();
  }, [name, x, y, containerRef]);

  return (
    <div
      ref={tipRef}
      className="pointer-events-none absolute z-20 hidden md:block max-w-[15.5rem] bg-ivory text-chocolate px-3 py-1.5 text-[13px] leading-snug border border-chocolate/10"
      style={style}
    >
      {name}
    </div>
  );
}

function LookSpread({ look, cover = false }: { look: Look; cover?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/${look.image}`)}
      alt={`Look ${look.name}`}
      className={
        cover
          ? "absolute inset-0 h-full w-full object-cover"
          : "absolute inset-0 h-full w-full object-cover object-center"
      }
      draggable={false}
    />
  );
}
