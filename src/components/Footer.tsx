import Link from "next/link";
import { NAV, NAV_COLLECTIONS, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory text-chocolate">
      <div className="grid gap-12 px-5 md:px-8 py-16 md:py-24 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="wordmark text-3xl md:text-4xl">{SITE_NAME}</p>
          <p className="editorial text-lg md:text-xl mt-6 max-w-md leading-snug">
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
        <div className="md:col-span-3 flex flex-col gap-2">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link hover:opacity-50">
              {l.label}
            </Link>
          ))}
          {NAV_COLLECTIONS.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link hover:opacity-50">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="md:col-span-3 text-sm text-mute leading-relaxed space-y-6">
          <div>
            <p className="label text-chocolate mb-3">Condiciones</p>
            <ul className="space-y-1 editorial">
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
      <div className="border-t border-line px-5 md:px-8 py-4 flex flex-col md:flex-row gap-2 md:items-center md:justify-between label text-mute">
        <span>Pedido de prueba · no se realiza ningún cobro</span>
        <span>Ciudad de México</span>
      </div>
    </footer>
  );
}
