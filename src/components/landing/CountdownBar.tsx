import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

export function CountdownBar() {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 14, s: 32 });

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft((t) => {
        let { h, m, s } = t;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 0; m = 14; s = 32; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="w-full bg-gradient-to-r from-rose/80 via-accent to-lavender/80 text-foreground text-sm">
      <div className="max-w-6xl mx-auto px-5 py-2 flex items-center justify-center gap-3 flex-wrap">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Flame className="h-4 w-4 text-destructive" />
          Oferta promocional termina em
        </span>
        <span className="inline-flex items-center gap-1 font-mono font-bold text-destructive tabular-nums">
          <span className="bg-card/80 rounded px-2 py-0.5">{pad(timeLeft.m)}</span>
          <span>:</span>
          <span className="bg-card/80 rounded px-2 py-0.5">{pad(timeLeft.s)}</span>
        </span>
      </div>
    </div>
  );
}