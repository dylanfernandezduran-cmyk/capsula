import Link from "next/link";
import { NAV, NAV_COLLECTIONS, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory text-chocolate">
      <div className="grid gap-12 px-5 md:px-8 py-20 md:py-28 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="wordmark text-4xl md:text-5xl">{SITE_NAME}</p>
          <p className="editorial italic text-2xl md:text-3xl mt-6 max-w-md leading-snug">
            Un lookbook independiente de prendas auténticas Alo Yoga y lululemon.
          </p>
          <p className="mt-6 max-w-md text-sm text-mute leading-relaxed">
            Esta no es la tienda oficial de ninguna de las dos marcas, ni está
            afiliada, autorizada o respaldada por ellas. Las fotografías y los
            nombres de estilo son oficiales de cada marca, usados para identificar
            mercancía auténtica de reventa. Los precios son de esta casa, no de
            las marcas.
          </p>
        </div>
        <div className="md:col-span-3 flex flex-col gap-2 text-sm">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-wine">
              {l.label}
            </Link>
          ))}
          {NAV_COLLECTIONS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-wine">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="md:col-span-3 text-sm text-mute leading-relaxed space-y-6">
          <div>
            <p className="label text-chocolate mb-3">Condiciones</p>
            <ul className="space-y-1">
              <li>Envío: por confirmar.</li>
              <li>Devoluciones: por confirmar.</li>
              <li>El checkout es una prueba: no se realiza ningún cobro ni se piden datos de tarjeta.</li>
            </ul>
          </div>
          <div>
            <p className="label text-chocolate mb-3">Video de portada</p>
            <p>
              «Two Female Tennis Player Standing at Court» de cottonbro studio,
              Pexels nº 5741120, bajo licencia Pexels (uso libre, crédito incluido).
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-5 md:px-8 py-5 flex flex-col md:flex-row gap-2 md:items-center md:justify-between text-[11px] tracking-[0.12em] uppercase text-mute">
        <span>Pedido de prueba · no se realiza ningún cobro</span>
        <span>Ciudad de México</span>
      </div>
    </footer>
  );
}
