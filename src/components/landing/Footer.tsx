import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background/80 py-12">
      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg text-background">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            Pequenos Brilhos
          </div>
          <p className="mt-4 text-sm text-background/60 max-w-xs">
            Desenvolvimento e alfabetização infantil com leveza, carinho e ciência.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold text-background mb-3">Plataforma</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#como-funciona" className="hover:text-background">Como funciona</a></li>
            <li><a href="#quiz" className="hover:text-background">Quiz gratuito</a></li>
            <li><a href="#planos" className="hover:text-background">Planos</a></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold text-background mb-3">Suporte</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-background">Central de ajuda</a></li>
            <li><a href="#" className="hover:text-background">Termos de uso</a></li>
            <li><a href="#" className="hover:text-background">Política de privacidade</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 mt-10 pt-6 border-t border-background/10 text-xs text-background/50 flex flex-wrap justify-between gap-2">
        <span>© {new Date().getFullYear()} Pequenos Brilhos. Todos os direitos reservados.</span>
        <span>Feito com 💜 para mães e pais que querem fazer diferente.</span>
      </div>
    </footer>
  );
}
