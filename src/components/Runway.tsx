"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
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
  const [narrow, setNarrow] = useState(false);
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

  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 1024);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const go = useCallback(
    (dir: number) => {
      setZoom(null);
      setIndex((i) => (i + dir + LOOKS.length) % LOOKS.length);
    },
    [],
  );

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
    const t = window.setInterval(() => go(1), 5200);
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

  const scale = zoom === null ? 1 : narrow ? 2 : 2.3;
  const pin = zoom !== null ? look.pins[zoom] : null;
  const origin = pin ? `${pin.x}% ${pin.y}%` : "50% 50%";

  const lookTotal = pieces.reduce((n, { product }) => n + product.price, 0);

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
      className={clsx("bg-ivory", standalone ? "pt-16 md:pt-[4.25rem] pb-0" : "py-0")}
    >
      {!standalone && (
        <div className="px-5 md:px-8 pt-20 md:pt-28 pb-8 flex items-end justify-between gap-6">
          <div>
            <p className="hud tracking-[0.16em] text-mute">Shop the look</p>
            <h2 className="display text-5xl md:text-7xl mt-2">La línea.</h2>
          </div>
          <Link href="/pasarela" className="hidden md:inline hud tracking-[0.16em]">
            Abrir pasarela →
          </Link>
        </div>
      )}

      <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] border-y border-line">
        {/* Stage */}
        <div
          className={clsx(
            "relative brackets stage-floor overflow-hidden text-on-stage",
            standalone
              ? "h-[calc(100dvh-4.25rem)] min-h-[620px]"
              : "min-h-[78vh] lg:min-h-[86vh]",
          )}
          onClick={() => {
            if (mode === "look" && zoom !== null) setZoom(null);
          }}
        >
          <div className="stage-grid absolute inset-0" />

          {mode === "stage" && (
            <>
              <div className="absolute top-8 left-8 right-8 z-20 flex justify-between gap-6 pointer-events-none">
                <div className="max-w-md">
                  <span className="inline-flex hud tracking-[0.16em] border border-white/30 rounded-full px-2.5 py-0.5 text-[10px]">
                    En sala
                  </span>
                  <h3 className="display text-[12vw] lg:text-[7vw] mt-4 text-white">LA LÍNEA.</h3>
                  <p className="mt-3 text-sm text-on-stage-mute max-w-xs leading-relaxed">
                    Seis looks con fotografía oficial. Entra al look y toca un pin
                    para ver la prenda.
                  </p>
                </div>
                <div className="hidden md:block text-right hud text-[9px] text-on-stage-mute tracking-[0.12em] whitespace-pre leading-relaxed">
                  {`ATELIER // LOOKBOOK.SYS
RENDER : STUDIO_SLATE

{ look : "${look.code}/${String(LOOKS.length).padStart(2, "0")}",
  name : "${look.name}",
  status : "en_sala" }`}
                </div>
              </div>

              <div className="absolute inset-x-0 top-28 bottom-16 md:top-36">
                {LOOKS.map((l, i) => {
                  const offset = i - index;
                  const abs = Math.abs(offset);
                  const x = offset * (narrow ? 42 : 22);
                  const recede = abs === 0 ? 0 : 18 + abs * 10;
                  const s = abs === 0 ? 1 : Math.max(0.78, 0.94 - abs * 0.06);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      aria-label={`Look ${l.code} ${l.name}`}
                      onClick={() => (abs === 0 ? enterLook(i) : setIndex(i))}
                      className="absolute left-1/2 bottom-0 origin-bottom flex items-end justify-center"
                      style={{
                        height: narrow ? "88%" : "94%",
                        width: narrow ? "70%" : "34%",
                        maxWidth: 460,
                        transform: `translateX(calc(-50% + ${x}vw)) translateY(${recede}px) scale(${s})`,
                        zIndex: 10 - abs,
                        filter: abs === 0 ? "none" : `blur(${Math.min(7, abs * 3)}px)`,
                        opacity: abs > 3 ? 0 : abs === 0 ? 1 : 0.78,
                        transition: reduced()
                          ? "none"
                          : "transform 0.8s cubic-bezier(0.22,1,0.36,1), filter 0.8s ease, opacity 0.8s ease",
                      }}
                    >
                      <LookFigure look={l} fill />
                    </button>
                  );
                })}
              </div>

              <p className="absolute bottom-20 right-8 hidden md:block hud text-[9px] text-on-stage-mute tracking-[0.12em]">
                X 50.0 / Y 100.0
                <br />
                AXIS : CENTER
              </p>
            </>
          )}

          {mode === "look" && (
            <div className="absolute inset-0 flex flex-col">
              <div className="relative z-20 flex items-start justify-between p-6 md:p-8 pointer-events-none">
                <div>
                  <p className="hud tracking-[0.16em] text-on-stage-mute">Look {look.code}</p>
                  <p className="display text-3xl md:text-5xl mt-1 text-white">{look.name}</p>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar look"
                  onClick={(e) => {
                    e.stopPropagation();
                    exitLook();
                  }}
                  className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white"
                >
                  <IconClose size={18} />
                </button>
              </div>

              <div className="relative flex-1 overflow-hidden">
                <div
                  className="absolute inset-0 flex items-end justify-center"
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: origin,
                    transition: reduced()
                      ? "none"
                      : "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <div className="relative h-[92%] w-auto max-w-[min(92%,420px)]">
                    <LookFigure look={look} fill />
                    {look.pins.map((p, i) => {
                      const product = getProduct(p.productId);
                      const active = zoom === i;
                      return (
                        <button
                          key={p.productId}
                          type="button"
                          aria-label={product?.name ?? `Prenda ${i + 1}`}
                          className={clsx("pin absolute -translate-x-1/2 -translate-y-1/2 z-10", active && "is-active")}
                          style={{ left: `${p.x}%`, top: `${p.y}%` }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setZoom(active ? null : i);
                          }}
                        >
                          {i + 1}
                          {active && product && (
                            <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap bg-paper text-ink px-2.5 py-1 text-[11px] font-sans tracking-normal normal-case rounded-sm">
                              {product.name}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="relative z-10 pb-20 pt-2 text-center hud text-[9px] tracking-[0.16em] text-on-stage-mute">
                {zoom === null ? "Toca un pin para ver la prenda" : "Toca a un lado para alejar"}
              </p>
            </div>
          )}

          {/* Look ticker */}
          <div className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-3 px-4 md:px-6 py-3 text-on-stage">
            <button type="button" aria-label="Look anterior" onClick={() => go(-1)} className="p-1">
              <IconArrowLeft size={18} />
            </button>
            <ol className="flex flex-1 items-center gap-4 overflow-x-auto rail hud text-[10px] tracking-[0.14em]">
              {LOOKS.map((l, i) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    className={clsx(
                      "flex items-center gap-2 pb-1 border-b",
                      i === index ? "border-white text-white" : "border-transparent text-white/50",
                    )}
                  >
                    <span>{l.code}</span>
                    {i === index && <span className="hidden sm:inline">{l.name}</span>}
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

        {/* In this look */}
        <aside className="bg-paper border-t lg:border-t-0 lg:border-l border-line flex flex-col min-h-[320px]">
          <div className="px-6 py-5 border-b border-line">
            <p className="hud tracking-[0.16em]">En este look</p>
            <p className="mt-1 text-sm text-mute">{look.dek}</p>
          </div>
          <ul className="flex-1 divide-y divide-line">
            {pieces.map(({ pin, product }, i) => {
              const way = product.colors.find((c) => c.n === pin.color) ?? product.colors[0];
              const img = way?.imgs[0];
              const opts = sizesFor(product.category);
              return (
                <li key={product.id} className="flex items-center gap-3 px-5 py-4">
                  <Link
                    href={`/producto/${product.id}`}
                    className="relative h-20 w-16 shrink-0 overflow-hidden bg-sand/30"
                  >
                    {img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset(`/images/${img}`)}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="pin absolute top-1 left-1 h-5 w-5 text-[9px]">{i + 1}</span>
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="hud text-[9px] tracking-[0.14em] text-mute">{pin.color}</p>
                    <Link href={`/producto/${product.id}`} className="block text-sm leading-snug mt-0.5">
                      {product.name}
                    </Link>
                    <p className="text-sm mt-1">{money(product.price)}</p>
                    <label className="mt-2 flex items-center gap-2 text-[11px] text-mute">
                      Talla
                      <select
                        className="bg-transparent border-b border-line text-ink"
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
                    className="grid h-9 w-9 place-items-center border border-line shrink-0"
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
                  Suma de las prendas identificadas en este look, al precio listado.
                  Sin descuento.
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
                className="mt-3 w-full hud tracking-[0.14em] text-[11px] text-mute"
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

function LookFigure({ look, fill = false }: { look: Look; fill?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/${look.image}`)}
      alt={`Look ${look.code} ${look.name}`}
      className={clsx(
        fill ? "h-full w-auto max-w-full object-contain mx-auto" : "w-full h-auto object-contain",
      )}
      style={{
        filter: "contrast(1.02)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 5%, black 96%, transparent 100%), linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 5%, black 96%, transparent 100%), linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
      draggable={false}
    />
  );
}
