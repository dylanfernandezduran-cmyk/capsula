import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory text-ink">
      <div className="grid gap-10 px-5 md:px-8 py-16 md:py-24 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="editorial text-3xl md:text-4xl max-w-md leading-snug">
            Un lookbook independiente de prendas auténticas Alo Yoga y lululemon.
          </p>
          <p className="mt-6 max-w-md text-sm text-mute leading-relaxed">
            Esta no es la tienda oficial de ninguna de las dos marcas, ni está
            afiliada, autorizada o respaldada por ellas. Las fotografías y los
            nombres de estilo son oficiales de cada marca, usados para identificar
            mercancía auténtica de reventa. Los precios son del lookbook, no de
            las marcas.
          </p>
        </div>
        <div className="md:col-span-3 flex flex-col gap-2 hud text-[11px] tracking-[0.14em]">
          <Link href="/tienda">Tienda</Link>
          <Link href="/pasarela">Pasarela</Link>
          <Link href="/coleccion/alo">Alo Yoga</Link>
          <Link href="/coleccion/lululemon">lululemon</Link>
          <Link href="/coleccion/pilates">Pilates</Link>
          <Link href="/coleccion/gym">Gym</Link>
          <Link href="/coleccion/tennis">Tennis</Link>
          <Link href="/coleccion/everyday">Everyday</Link>
        </div>
        <div className="md:col-span-3 text-sm text-mute leading-relaxed">
          <p className="hud text-[11px] tracking-[0.14em] text-ink mb-3">Video</p>
          <p>
            El video de portada es «Two Female Tennis Player Standing at
            Court» de cottonbro studio, Pexels nº 5741120, bajo licencia
            Pexels (uso libre, crédito incluido).
          </p>
        </div>
      </div>
      <div className="border-t border-line px-5 md:px-8 py-5 flex flex-col md:flex-row gap-2 md:items-center md:justify-between hud text-[10px] tracking-[0.14em] text-mute">
        <span>Demostración · no se realiza ningún cobro</span>
        <span>Ciudad de México</span>
      </div>
    </footer>
  );
}
