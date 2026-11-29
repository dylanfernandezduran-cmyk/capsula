import type { Metadata } from "next";
import { CatalogClient } from "./CatalogClient";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Tienda",
  description: `Selección de ${products.length} estilos auténticos Alo Yoga y lululemon. Tienda independiente, no afiliada a las marcas.`,
};

export default function TiendaPage() {
  return (
    <div className="page-enter pt-28 md:pt-32">
      <header className="px-5 md:px-10 pb-6 md:pb-10 md:grid md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <p className="label text-mute">La selección</p>
          <h1 className="display italic text-5xl md:text-8xl mt-2 md:mt-3">La tienda.</h1>
        </div>
        <p className="editorial italic mt-4 md:mt-0 md:col-span-5 text-mute">
          {products.length} estilos con fotografía oficial. Precios de esta casa, no de las marcas.
        </p>
      </header>
      <CatalogClient />
    </div>
  );
}
