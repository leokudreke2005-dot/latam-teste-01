export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 bg-card">
      <div className="absolute inset-0 surface-hero opacity-70" />
      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">
          Finalmente uma forma simples de ajudar seu filho a aprender — com leveza, carinho e resultado.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Sem briga. Sem pressão. Sem culpa. Comece hoje mesmo, em poucos minutos.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#planos" className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-bold btn-hero">
            Estimular meu filho em casa
          </a>
          <a href="#quiz" className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-semibold bg-card border border-border text-foreground hover:bg-muted transition">
            Refazer o quiz
          </a>
        </div>
      </div>
    </section>
  );
}
