import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const messages = [
  "Fernanda, de SP, acabou de liberar o acesso 💜",
  "Juliana escolheu o Plano Completo 🎉",
  "125 mães acessaram nas últimas 24h 🔥",
  "Patrícia liberou as atividades para o Bento ✨",
  "Aline ganhou os bônus exclusivos 🎁",
  "Camila começou a trilha de alfabetização 📚",
];

export function SocialProofToast() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % messages.length);
        setVisible(true);
      }, 400);
    }, 6000);
    return () => clearInterval(cycle);
  }, [visible]);

  return (
    <div
      className={`fixed bottom-24 md:bottom-6 left-4 z-40 max-w-[280px] transition-all duration-400 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="card-floaty px-4 py-3 flex items-start gap-3 bg-card/95 backdrop-blur">
        <div className="h-9 w-9 rounded-full bg-mint/60 flex items-center justify-center shrink-0">
          <CheckCircle2 className="h-5 w-5 text-grape" />
        </div>
        <div className="text-sm text-foreground leading-snug">{messages[idx]}</div>
      </div>
    </div>
  );
}