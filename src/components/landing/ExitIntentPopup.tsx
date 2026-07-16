import { useEffect, useState } from "react";
import { X, Gift, Sparkles } from "lucide-react";

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (shown) return;
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setOpen(true);
        setShown(true);
      }
    };
    document.addEventListener("mouseleave", onLeave);
    return () => document.removeEventListener("mouseleave", onLeave);
  }, [shown]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-fade-swap">
      <div className="relative max-w-md w-full card-floaty p-7 text-center animate-slide-up">
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="mx-auto h-14 w-14 rounded-full bg-sunny/60 flex items-center justify-center">
          <Gift className="h-7 w-7 text-grape" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-foreground">Espere, mãe! 💜</h3>
        <p className="mt-3 text-muted-foreground">
          Liberamos um <strong className="text-foreground">desconto especial</strong> para você ajudar seu filho hoje. Aproveite antes que o tempo acabe.
        </p>
        <a
          href="#planos"
          onClick={() => setOpen(false)}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold btn-hero animate-pulse-soft"
        >
          <Sparkles className="h-5 w-5" /> Liberar meu desconto agora
        </a>
        <button
          onClick={() => setOpen(false)}
          className="mt-3 text-xs text-muted-foreground hover:text-foreground"
        >
          Não, prefiro continuar sem o desconto
        </button>
      </div>
    </div>
  );
}