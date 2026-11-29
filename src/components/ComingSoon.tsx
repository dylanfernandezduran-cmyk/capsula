export function ComingSoon({ wardrobe = "Hombre" }: { wardrobe?: string }) {
  return (
    <section className="page-enter min-h-[80vh] flex flex-col items-center justify-center px-6 pt-28 pb-24 text-center">
      <p className="label text-mute">{wardrobe}</p>
      <h1 className="display text-4xl md:text-6xl mt-5 leading-[0.95]">Próximamente</h1>
      <p className="editorial mt-6 text-[15px] text-mute max-w-md leading-relaxed">
        El vestidor de hombre se está preparando. Vuelve pronto.
      </p>
    </section>
  );
}
