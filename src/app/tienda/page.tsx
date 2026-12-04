import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "./CatalogClient";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Tienda",
  description: `Selección de ${products.length} estilos auténticos de las marcas de la casa. Tienda independiente, no afiliada a las marcas.`,
};

export default function TiendaPage() {
  return (
    <div className="page-enter pt-20 md:pt-24">
      <header className="px-5 md:px-8 pb-5 md:pb-6 md:flex md:items-end md:justify-between md:gap-8">
        <div>
          <h1 className="display text-3xl md:text-4xl">La tienda</h1>
        </div>
        <p className="editorial mt-3 md:mt-0 text-sm text-mute max-w-md">
          {products.length} estilos con fotografía oficial. Precios de esta casa, no de las marcas.
        </p>
      </header>
      <Suspense fallback={null}>
        <CatalogClient />
      </Suspense>
    </div>
  );
}
