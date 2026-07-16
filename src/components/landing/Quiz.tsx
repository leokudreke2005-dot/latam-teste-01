import { useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";

type Question = { id: string; question: string; options: string[] };

const questions: Question[] = [
  { id: "idade", question: "Qual é a idade do seu filho(a)?", options: ["0 a 2 anos", "3 a 4 anos", "5 a 6 anos", "7 a 10 anos"] },
  { id: "concentracao", question: "Como está a concentração da criança?", options: ["Muito boa", "Razoável", "Pouca, se distrai fácil", "Quase nenhuma"] },
  { id: "letras", question: "Ela já reconhece letras e números?", options: ["Reconhece tudo", "Algumas letras", "Só os números", "Ainda não"] },
  { id: "telas", question: "Quanto tempo de tela por dia?", options: ["Menos de 1h", "1 a 2 horas", "3 a 4 horas", "Mais de 4 horas"] },
  { id: "interesse", question: "Ela demonstra interesse em aprender?", options: ["Sim, adora", "Às vezes", "Pouco", "Quase nada"] },
  { id: "escola", question: "Como vai na escola (ou pré-escola)?", options: ["Muito bem", "Acompanha", "Tem dificuldades", "Ainda não estuda"] },
  { id: "preocupacao", question: "Qual é a sua maior preocupação hoje?", options: ["Atraso na alfabetização", "Falta de foco", "Excesso de telas", "Falta de interesse"] },
];

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const total = questions.length;
  const current = questions[step];
  const progress = done ? 100 : ((step) / total) * 100;

  const select = (opt: string) => {
    setAnswers((a) => ({ ...a, [current.id]: opt }));
    setTimeout(() => {
      if (step < total - 1) setStep(step + 1);
      else setDone(true);
    }, 200);
  };

  return (
    <section id="quiz" className="py-20 md:py-28 bg-card">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Quiz inteligente • 1 minuto</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">Descubra o plano ideal para seu filho</h2>
          <p className="mt-4 text-muted-foreground text-lg">Responda 7 perguntas rápidas e receba uma recomendação personalizada — gratuito.</p>
        </div>

        <div className="mt-12 card-floaty p-6 md:p-10">
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-gradient-to-r from-rose to-grape transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-3 text-xs text-muted-foreground flex justify-between">
            <span>{done ? "Concluído" : `Pergunta ${step + 1} de ${total}`}</span>
            <span>{Math.round(progress)}%</span>
          </div>

          {!done ? (
            <div key={step} className="mt-8 animate-fade-swap">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">{current.question}</h3>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {current.options.map((opt) => {
                  const selected = answers[current.id] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => select(opt)}
                      className={`text-left rounded-2xl px-5 py-4 border-2 transition font-medium ${
                        selected
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border bg-background hover:border-primary/40 hover:bg-secondary/50 text-foreground"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <div className="mt-8 flex justify-between">
                <button
                  disabled={step === 0}
                  onClick={() => setStep(Math.max(0, step - 1))}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" /> Voltar
                </button>
                <span className="text-xs text-muted-foreground">Selecione uma opção</span>
              </div>
            </div>
          ) : (
            <div className="mt-8 text-center py-6 animate-slide-up">
              <div className="mx-auto h-16 w-16 rounded-full bg-mint/40 flex items-center justify-center">
                <CheckCircle2 className="h-9 w-9 text-grape" />
              </div>
              <h3 className="mt-5 text-2xl md:text-3xl font-bold text-foreground">
                Analisamos as respostas do seu filho ✨
              </h3>
              <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
                Identificamos o perfil ideal e montamos uma recomendação personalizada com atividades, jogos e trilhas para os próximos dias.
              </p>

              <div className="mt-6 grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
                {[
                  { label: "Leitura", v: 72 },
                  { label: "Foco", v: 58 },
                  { label: "Coordenação", v: 84 },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl bg-secondary/60 p-4">
                    <div className="flex justify-between text-xs font-semibold text-foreground">
                      <span>{s.label}</span><span>{s.v}%</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-grape to-rose transition-all duration-1000" style={{ width: `${s.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-sunny/50 px-4 py-2 text-sm font-bold text-foreground">
                🎁 Bônus desbloqueado: desconto especial liberado!
              </div>

              <a href="#planos" className="mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold btn-hero animate-pulse-soft">
                <Sparkles className="h-5 w-5" /> Ver meu plano recomendado
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
