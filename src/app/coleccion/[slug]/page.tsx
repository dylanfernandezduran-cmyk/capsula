import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allCollections, getCollection } from "@/lib/collections";
import { ProductCard } from "@/components/ProductCard";
import { ForWomen } from "@/components/ForWomen";
import { ICONOS_COLOR } from "@/lib/products";

export function generateStaticParams() {
  return allCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return { title: "Colección" };
  return { title: c.title, description: c.dek };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();

  return (
    <ForWomen>
    <div className="page-enter pt-20 md:pt-24 px-5 md:px-8 pb-24">
      <h1 className="display text-3xl md:text-4xl">{c.title}</h1>
      <p className="editorial mt-3 text-sm text-mute max-w-xl">{c.dek}</p>
      <p className="text-sm text-mute mt-8 mb-8">
        {c.items.length} {c.items.length === 1 ? "estilo" : "estilos"}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12">
        {c.items.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 8} initialColor={c.slug === "iconos" ? ICONOS_COLOR[p.id] : undefined} />
        ))}
      </div>
    </div>
    </ForWomen>
  );
}
