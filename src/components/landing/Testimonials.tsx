import { Star } from "lucide-react";

const items = [
  {
    name: "Camila, mãe do Theo (5)",
    text: "Em 2 semanas meu filho começou a reconhecer as letras do nome. Eu chorei. Achei que ele tinha algum atraso e era só falta do estímulo certo.",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces",
  },
  {
    name: "Juliana, mãe da Helena (4)",
    text: "A Helena trocou o celular pelas atividades imprimíveis. Hoje ela me pede pra brincar de aprender. Vale cada centavo.",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces",
  },
  {
    name: "Patrícia, mãe do Bento (7)",
    text: "A professora elogiou a evolução dele em leitura. Eu sentia tanta culpa de não saber ajudar… agora me sinto uma mãe presente de verdade.",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=faces",
  },
  {
    name: "Aline, mãe da Maitê (3)",
    text: "Foco, paciência e vontade de aprender. Em 1 mês minha filha mudou completamente. Indico pra todas as amigas.",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=faces",
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 md:py-28 bg-card">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Histórias reais</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">Mães que viram seus filhos brilharem</h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {items.map((t) => (
            <div key={t.name} className="card-floaty p-7 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <div className="flex gap-0.5 text-sunny">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-foreground leading-relaxed">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={t.photo}
                  alt={t.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div className="text-sm font-semibold text-foreground">{t.name}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { n: "12.000+", l: "famílias atendidas" },
            { n: "4,9/5", l: "avaliação média" },
            { n: "98%", l: "de mães satisfeitas" },
            { n: "7 dias", l: "para ver resultado" },
          ].map((s) => (
            <div key={s.l} className="card-floaty py-6 px-4">
              <div className="text-3xl font-bold text-primary">{s.n}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
