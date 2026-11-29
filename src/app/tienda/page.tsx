import type { Metadata } from "next";
import { CatalogClient } from "./CatalogClient";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Tienda",
  description: `Lookbook de ${products.length} estilos auténticos Alo Yoga y lululemon. Tienda independiente, no afiliada a las marcas.`,
};

export default function TiendaPage() {
  return (
    <div className="page-enter pt-24 md:pt-28">
      <header className="px-5 md:px-8 pb-10">
        <p className="hud tracking-[0.16em] text-mute">Inventario</p>
        <h1 className="display text-6xl md:text-8xl mt-2">La tienda.</h1>
        <p className="editorial italic mt-4 text-mute max-w-xl">
          {products.length} estilos con fotografía oficial. Precios del lookbook, no de las marcas.
        </p>
      </header>
      <CatalogClient />
    </div>
  );
}
