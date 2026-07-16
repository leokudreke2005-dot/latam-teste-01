import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export function StickyMobileCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-50 transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <div className="m-3 rounded-2xl bg-card/95 backdrop-blur border border-border shadow-[var(--shadow-glow)] p-2 flex items-center gap-2">
        <div className="text-xs px-2 leading-tight">
          <div className="font-bold text-foreground">R$23,90 vitalício</div>
          <div className="text-muted-foreground">Acesso imediato</div>
        </div>
        <a
          href="#planos"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3 font-bold btn-hero animate-pulse-soft text-sm"
        >
          <Sparkles className="h-4 w-4" /> Liberar acesso
        </a>
      </div>
    </div>
  );
}