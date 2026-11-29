import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center pt-24">
      <p className="label text-mute">Página ausente</p>
      <h1 className="display text-3xl md:text-5xl mt-4">No encontramos esta página.</h1>
      <Link href="/" className="mt-8 label tracking-[0.16em] hover:text-wine">
        Volver al inicio
      </Link>
    </div>
  );
}
