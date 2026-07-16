import { Check, Crown, Sparkles, Lock, ShieldCheck, Zap, Smartphone, Star } from "lucide-react";

const basic = [
  "Atividades básicas de alfabetização",
  "Exercícios de leitura e escrita inicial",
  "Jogos educativos divertidos",
  "Coordenação motora",
  "PDFs imprimíveis prontos",
  "Acesso imediato",
];
const basicBonus = ["Rotina infantil saudável", "Atividades anti-tela", "Mini ebook de foco infantil"];

const full = [
  "Tudo do plano Aprender Brincando",
  "Trilhas personalizadas por idade (0–10 anos)",
  "Programa completo de leitura e escrita",
  "Treino de concentração infantil",
  "Jogos interativos exclusivos",
  "Método passo a passo para os pais",
  "Novas atividades toda semana",
  "Área exclusiva de membros",
  "Acesso vitalício",
];
const fullBonus = [
  "Método anti-telas em 7 dias",
  "100 atividades imprimíveis exclusivas",
  "Técnicas de foco infantil",
  "Coordenação motora avançada",
  "Calendário educativo mensal",
  "Jogos exclusivos para a família",
  "Guia para ensinar sem estresse",
];

export function Plans() {
  return (
    <section id="planos" className="py-20 md:py-28 surface-soft">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Escolha o melhor para sua família</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">Investimento menor que um lanche. Resultado para a vida toda.</h2>
          <p className="mt-4 text-muted-foreground text-lg">Acesso imediato, garantia de 7 dias e sem mensalidade no plano completo.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 items-start">
          {/* Basic */}
          <div className="card-floaty p-8 md:p-10">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Plano Básico</span>
            </div>
            <h3 className="mt-2 text-3xl font-bold text-foreground">Aprender Brincando</h3>
            <p className="mt-2 text-muted-foreground">Para começar a estimular hoje mesmo.</p>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-bold text-foreground">R$9<span className="text-2xl">,90</span></span>
              <span className="text-muted-foreground mb-2">pagamento único</span>
            </div>
            <ul className="mt-6 space-y-3">
              {basic.map((b) => (
                <li key={b} className="flex gap-3 text-foreground">
                  <Check className="h-5 w-5 text-grape shrink-0 mt-0.5" /> <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-secondary/60 p-4">
              <div className="text-xs font-semibold text-primary uppercase tracking-wider">Bônus inclusos</div>
              <ul className="mt-2 space-y-1 text-sm text-foreground/90">
                {basicBonus.map((b) => <li key={b}>🎁 {b}</li>)}
              </ul>
            </div>
            <a href="#" className="mt-7 w-full inline-flex items-center justify-center rounded-full px-6 py-3.5 font-semibold bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition">
              Quero estimular meu filho agora
            </a>
            <div className="mt-3 text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
              <Lock className="h-3 w-3" /> Compra 100% segura
            </div>
          </div>

          {/* Full */}
          <div className="relative md:scale-[1.03]">
            <div className="absolute -inset-1 bg-gradient-to-br from-sunny via-rose to-grape rounded-[2.5rem] opacity-50 blur-xl" />
            <div className="relative card-floaty p-8 md:p-10 shimmer-gold">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-foreground bg-gradient-to-r from-sunny to-accent border border-foreground/10 shadow-md whitespace-nowrap">
                <Star className="h-3.5 w-3.5 fill-current" /> MAIS ESCOLHIDO PELAS MÃES
              </div>
              <div className="flex items-center gap-2 text-primary">
                <Crown className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wider">Plano Completo</span>
              </div>
              <h3 className="mt-2 text-3xl font-bold text-foreground">Desenvolvimento Completo</h3>
              <p className="mt-2 text-muted-foreground">A solução completa que transforma a rotina da sua casa.</p>

              <div className="mt-6">
                <div className="text-sm text-muted-foreground line-through">De R$197,00</div>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-5xl font-bold text-primary">R$23<span className="text-2xl">,90</span></span>
                  <span className="text-muted-foreground mb-2">à vista, vitalício</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/60 px-3 py-1 text-xs font-bold text-foreground">
                    💸 Economize 76% hoje
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sunny/50 px-3 py-1 text-xs font-semibold text-foreground">
                    ⏰ Oferta por tempo limitado
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {full.map((b) => (
                  <li key={b} className="flex gap-3 text-foreground">
                    <Check className="h-5 w-5 text-grape shrink-0 mt-0.5" /> <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-secondary to-accent/40 p-5">
                <div className="text-xs font-bold text-primary uppercase tracking-wider">🎁 Super Bônus exclusivos</div>
                <ul className="mt-3 space-y-1.5 text-sm text-foreground/90">
                  {fullBonus.map((b) => <li key={b} className="flex gap-2"><span>✨</span>{b}</li>)}
                </ul>
              </div>

              <a href="#" className="mt-7 w-full inline-flex items-center justify-center rounded-full px-6 py-4 text-lg font-bold btn-hero animate-pulse-soft">
                Quero o plano completo agora
              </a>
              <div className="mt-3 text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                <Lock className="h-3 w-3" /> Pagamento seguro • Garantia de 7 dias
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto">
          {[
            { icon: Zap, label: "Acesso imediato" },
            { icon: ShieldCheck, label: "Compra 100% segura" },
            { icon: Star, label: "Mais vendido" },
            { icon: Crown, label: "Aprovado por pais" },
            { icon: Smartphone, label: "Funciona no celular" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="card-floaty py-3 px-2 text-center text-xs font-semibold text-foreground flex flex-col items-center gap-1.5">
              <Icon className="h-5 w-5 text-primary" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
