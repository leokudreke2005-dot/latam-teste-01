import { Sparkles } from "lucide-react";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--shadow-soft)]">
            <Sparkles className="h-5 w-5" />
          </span>
          Pequenos Brilhos
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          <a href="#como-funciona" className="hover:text-foreground transition">Como funciona</a>
          <a href="#quiz" className="hover:text-foreground transition">Quiz gratuito</a>
          <a href="#planos" className="hover:text-foreground transition">Planos</a>
          <a href="#depoimentos" className="hover:text-foreground transition">Depoimentos</a>
        </nav>
        <a href="#planos" className="hidden sm:inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold btn-hero">
          Começar agora
        </a>
      </div>
    </header>
  );
}
