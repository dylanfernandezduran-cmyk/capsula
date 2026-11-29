import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allCollections, getCollection } from "@/lib/collections";
import { ProductCard } from "@/components/ProductCard";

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
    <div className="page-enter pt-24 md:pt-28 px-5 md:px-8 pb-24">
      <p className="hud tracking-[0.16em] text-mute">{c.eyebrow}</p>
      <h1 className="display text-6xl md:text-8xl mt-2">{c.title}.</h1>
      <p className="editorial italic mt-4 text-mute max-w-xl">{c.dek}</p>
      <p className="hud tracking-[0.14em] text-mute mt-8 mb-8">
        {c.items.length} {c.items.length === 1 ? "estilo" : "estilos"}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12">
        {c.items.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 8} />
        ))}
      </div>
    </div>
  );
}
