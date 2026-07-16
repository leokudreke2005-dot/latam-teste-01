import heroImg from "@/assets/hero-mae-filho.jpg";
import { Heart, Star, Shield } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden surface-hero">
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-rose/40 blur-3xl animate-blob" />
      <div className="absolute top-40 -right-20 h-80 w-80 rounded-full bg-lavender/40 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />

      <div className="relative max-w-6xl mx-auto px-5 pt-14 pb-20 md:pt-20 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-card/80 backdrop-blur px-4 py-1.5 text-xs font-semibold text-primary border border-border">
            <Heart className="h-3.5 w-3.5" /> Para crianças de 0 a 10 anos
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-[1.05] text-foreground">
            O método divertido que ajuda seu filho a{" "}
            <span className="text-primary">ler, escrever e se concentrar</span>{" "}
            sem pressão.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Em poucos minutos por dia, mesmo sem experiência, você transforma o tempo em casa em momentos de aprendizado, carinho e evolução real — longe do excesso de telas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quiz" className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold btn-hero">
              Quero ajudar meu filho
            </a>
            <a href="#como-funciona" className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold bg-card border border-border text-foreground hover:bg-muted transition">
              Como funciona
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Star className="h-4 w-4 text-sunny fill-sunny" /> Mais de 12.000 famílias</div>
            <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-mint" /> Acesso imediato e seguro</div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-rose/50 to-lavender/50 rounded-[2.5rem] blur-2xl" />
          <div className="relative card-floaty overflow-hidden rounded-[2.5rem] p-2 animate-float">
            <img
              src={heroImg}
              alt="Mãe lendo um livro colorido com seu filho sorrindo"
              width={1024}
              height={1024}
              className="w-full h-auto rounded-[2rem]"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 card-floaty px-4 py-3 flex items-center gap-3 rotate-[-4deg]">
            <div className="h-9 w-9 rounded-full bg-mint/60 flex items-center justify-center">📚</div>
            <div className="text-xs">
              <div className="font-semibold text-foreground">+200 atividades</div>
              <div className="text-muted-foreground">prontas para imprimir</div>
            </div>
          </div>
          <div className="absolute -top-4 -right-2 card-floaty px-4 py-3 flex items-center gap-3 rotate-[5deg]">
            <div className="h-9 w-9 rounded-full bg-sunny/70 flex items-center justify-center">⭐</div>
            <div className="text-xs">
              <div className="font-semibold text-foreground">10 min/dia</div>
              <div className="text-muted-foreground">resultado real</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
