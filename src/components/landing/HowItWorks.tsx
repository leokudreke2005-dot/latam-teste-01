import { ClipboardList, Sparkles, TrendingUp } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "1. Faça o quiz gratuito", text: "Em 1 minuto descobrimos o perfil do seu filho e o que ele mais precisa agora." },
  { icon: Sparkles, title: "2. Receba o plano ideal", text: "Atividades, jogos e trilhas selecionadas para a idade e o momento da criança." },
  { icon: TrendingUp, title: "3. Veja a evolução", text: "Em poucos dias você nota mais foco, curiosidade e vontade de aprender." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-28 surface-soft">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">Simples assim. Sem complicação.</h2>
          <p className="mt-4 text-muted-foreground text-lg">Um caminho leve para mães e pais que querem fazer diferente.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.title} className="card-floaty p-8 text-center">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-bold text-xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
