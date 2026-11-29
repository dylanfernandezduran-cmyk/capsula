import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center">
      <p className="hud tracking-[0.16em] text-mute">404</p>
      <h1 className="display text-6xl mt-3">Página no encontrada.</h1>
      <Link href="/" className="mt-8 hud tracking-[0.16em]">
        Volver al lookbook →
      </Link>
    </div>
  );
}
