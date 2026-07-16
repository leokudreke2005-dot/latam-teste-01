const items = [
  { emoji: "😟", title: "Medo do atraso escolar", text: "Você sente que seu filho está ficando para trás dos coleguinhas." },
  { emoji: "📱", title: "Excesso de telas", text: "O celular virou o entretenimento principal — e você não sabe como reverter." },
  { emoji: "🌀", title: "Falta de foco", text: "A criança não consegue se concentrar nem por poucos minutos." },
  { emoji: "📖", title: "Dificuldade de aprender", text: "As letras, números e palavras parecem um desafio gigante." },
  { emoji: "💔", title: "Desinteresse pelos estudos", text: "Estudar virou choro, briga e estresse na sua casa." },
  { emoji: "🥺", title: "Culpa de não dar conta", text: "Você se cobra por não saber como ensinar em casa." },
];

export function Pains() {
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Você não está sozinha</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
            Se você sente alguma dessas coisas… respira. Tem solução.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Milhares de mães chegaram aqui sentindo exatamente o mesmo. E descobriram que o segredo não é cobrar mais — é ensinar com leveza.
          </p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => (
            <div key={it.title} className="card-floaty p-6 hover:-translate-y-1 transition">
              <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-2xl">{it.emoji}</div>
              <h3 className="mt-4 font-bold text-lg text-foreground">{it.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
