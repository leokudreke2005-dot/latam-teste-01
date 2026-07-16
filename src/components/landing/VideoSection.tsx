import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Sparkles, ArrowRight } from "lucide-react";

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section className="relative py-12 md:py-16 surface-soft">
      <div className="absolute -top-10 right-10 h-56 w-56 rounded-full bg-sunny/30 blur-3xl animate-blob" />
      <div className="relative max-w-4xl mx-auto px-5">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-card/80 backdrop-blur px-4 py-1.5 text-xs font-semibold text-primary border border-border">
            <Sparkles className="h-3.5 w-3.5" /> Veja em 60 segundos
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
            Como o método transforma o aprendizado do seu filho
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Crianças concentradas, sorrindo e aprendendo de verdade — sem briga, sem celular o dia todo.
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-3 bg-gradient-to-br from-rose/50 via-lavender/50 to-sunny/40 rounded-[2.5rem] blur-2xl opacity-80" />
          <div className="relative card-floaty overflow-hidden rounded-[2rem] p-1.5 shadow-[var(--shadow-glow)]">
            <div className="relative rounded-[1.5rem] overflow-hidden bg-foreground/5 aspect-[9/16] sm:aspect-video max-h-[80vh] mx-auto">
              <video
                ref={videoRef}
                src="/videos/hero-video.mp4"
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />

              {!playing && (
                <button
                  onClick={togglePlay}
                  aria-label="Reproduzir vídeo"
                  className="absolute inset-0 flex items-center justify-center bg-foreground/20 backdrop-blur-sm transition"
                >
                  <span className="h-20 w-20 rounded-full bg-card/95 flex items-center justify-center shadow-[var(--shadow-glow)] animate-pulse-soft">
                    <Play className="h-9 w-9 text-primary fill-primary ml-1" />
                  </span>
                </button>
              )}

              <div className="absolute bottom-3 right-3 flex gap-2">
                <button
                  onClick={togglePlay}
                  aria-label={playing ? "Pausar" : "Reproduzir"}
                  className="h-10 w-10 rounded-full bg-card/90 backdrop-blur flex items-center justify-center border border-border hover:scale-105 transition"
                >
                  {playing ? <Pause className="h-4 w-4 text-foreground" /> : <Play className="h-4 w-4 text-foreground ml-0.5" />}
                </button>
                <button
                  onClick={toggleMute}
                  aria-label={muted ? "Ativar som" : "Silenciar"}
                  className="h-10 w-10 rounded-full bg-card/90 backdrop-blur flex items-center justify-center border border-border hover:scale-105 transition"
                >
                  {muted ? <VolumeX className="h-4 w-4 text-foreground" /> : <Volume2 className="h-4 w-4 text-foreground" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm font-semibold text-primary mb-3">
            💜 Mais de 12.000 famílias já transformaram a rotina dos filhos
          </p>
          <a
            href="#quiz"
            className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base md:text-lg font-bold btn-hero animate-pulse-soft"
          >
            Quero meu diagnóstico gratuito <ArrowRight className="h-5 w-5" />
          </a>
          <div className="mt-3 text-xs text-muted-foreground">
            Leva menos de 2 minutos · Resultado personalizado por idade
          </div>
        </div>
      </div>
    </section>
  );
}