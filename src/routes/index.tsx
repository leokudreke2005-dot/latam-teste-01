import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Check,
  Flame,
  Frame,
  Gift,
  PartyPopper,
  Cake,
  Baby,
  Heart,
  Package,
  Home,
  Wallet,
  Clock,
  Users,
  TrendingUp,
  Palette,
  ShieldCheck,
  Star,
  ArrowRight,
  Infinity as InfinityIcon,
  RefreshCw,
  Instagram,
  Facebook,
  MessageCircle,
  Music2,
  Award,
  BookOpen,
  Calculator,
  BarChart3,
  Megaphone,
  FileText,
  Camera,
  Crown,
  Zap,
} from "lucide-react";

import heroAsset from "@/assets/hero-manualidades.png.asset.json";
import { trackMetaEvent } from "@/lib/meta-pixel";
import imgCandles from "@/assets/product-candles.jpg";
import imgBaskets from "@/assets/product-baskets.jpg";
import imgFavors from "@/assets/product-favors.jpg";
import imgFrames from "@/assets/product-frames.jpg";
import imgBirthday from "@/assets/product-birthday.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <SocialProofStrip />
      <Pain />
      <WhatYouLearn />
      <AlsoLearn />
      <Benefits />
      <Testimonials />
      <Plans />
      <Guarantee />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.5_0.16_148)] shadow-[var(--shadow-elegant)]">
        <Sparkles className="h-4 w-4 text-primary-foreground" />
      </div>
      <span className="font-display text-lg font-bold tracking-tight">
        Manos<span className="text-gradient-gold">QueGanan</span>
      </span>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#aprender" className="hover:text-foreground">Qué aprenderás</a>
          <a href="#beneficios" className="hover:text-foreground">Beneficios</a>
          <a href="#planes" className="hover:text-foreground">Planes</a>
          <a href="#faq" className="hover:text-foreground">Preguntas</a>
        </nav>
        <a href="#planes" className="btn-cta !py-2.5 !px-5 text-sm">
          Empezar ahora
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[var(--gold-soft)] blur-3xl opacity-70" />
        <div className="absolute right-0 top-40 h-[28rem] w-[28rem] rounded-full bg-[color-mix(in_oklab,var(--primary)_18%,transparent)] blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="animate-float-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--gold)_50%,transparent)] bg-[var(--gold-soft)]/60 px-4 py-1.5 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-[color-mix(in_oklab,var(--gold)_70%,black)]" />
            Curso #1 en manualidades rentables
          </div>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] md:text-6xl">
            Convierte tu tiempo libre en un{" "}
            <span className="text-gradient-gold">ingreso extra</span> desde casa
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Aprende paso a paso a fabricar manualidades de alta demanda y descubre
            cómo venderlas desde casa, incluso si nunca has emprendido o no
            tienes experiencia.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#planes" className="btn-cta">
              Quiero empezar ahora <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#aprender" className="btn-ghost-gold">
              Ver todo lo que aprenderé
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]" />
              ))}
              <span className="ml-1 font-medium text-foreground">4.9/5</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              7 días de garantía
            </div>
            <div className="flex items-center gap-2">
              <InfinityIcon className="h-4 w-4 text-primary" />
              Acceso de por vida
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-[var(--gold-soft)] to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-[1.75rem] border border-border shadow-[var(--shadow-elegant)]">
            <img
              src={heroAsset.url}
              alt="Manualidades premium: velas, cuadros y cestas"
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-[var(--shadow-soft)] md:block">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Estudiantes activos</div>
                <div className="font-display text-xl font-bold">+12.480</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProofStrip() {
  const stats = [
    { k: "+12.480", v: "Estudiantes" },
    { k: "100+", v: "Clases en video" },
    { k: "4.9/5", v: "Calificación" },
    { k: "7 días", v: "Garantía" },
  ];
  return (
    <section className="border-y border-border bg-[var(--cream)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.v} className="text-center">
            <div className="font-display text-2xl font-bold md:text-3xl">{s.k}</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pain() {
  const items = [
    { icon: Wallet, t: "El dinero ya no alcanza para llegar a fin de mes." },
    { icon: TrendingUp, t: "Quieres un ingreso extra pero no sabes por dónde empezar." },
    { icon: Clock, t: "Estás cansado de depender únicamente de un salario." },
    { icon: Home, t: "Quieres trabajar desde casa y pasar más tiempo con tu familia." },
    { icon: Package, t: "Buscas un negocio con poca inversión y alto potencial de ganancias." },
    { icon: Palette, t: "Te gustaría ganar dinero haciendo algo creativo." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Antes de continuar</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          ¿Te identificas con alguna de estas situaciones?
        </h2>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, t }) => (
          <div key={t} className="card-premium p-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-4 text-base leading-relaxed">{t}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-2xl text-center font-display text-2xl italic text-foreground/90 md:text-3xl">
        Si respondiste “sí” a cualquiera de estas preguntas,{" "}
        <span className="text-gradient-gold not-italic font-semibold">este curso fue creado para ti.</span>
      </p>
    </section>
  );
}

function WhatYouLearn() {
  const products = [
    { img: imgCandles, icon: Flame, name: "Velas aromáticas", desc: "Artesanales, con márgenes altísimos." },
    { img: imgFrames, icon: Frame, name: "Cuadros decorativos", desc: "Decoración de alta demanda." },
    { img: imgBaskets, icon: Gift, name: "Cestas de desayuno", desc: "El regalo estrella todo el año." },
    { img: imgFavors, icon: PartyPopper, name: "Recuerdos para fiestas", desc: "Pedidos grandes, buena ganancia." },
    { img: imgBirthday, icon: Cake, name: "Decoración de cumpleaños", desc: "Servicio con reservas anticipadas." },
    { img: imgFavors, icon: Baby, name: "Decoración de baby shower", desc: "Un nicho emocional y rentable." },
    { img: imgBirthday, icon: Heart, name: "Decoración para bodas", desc: "Los tickets más altos del mercado." },
    { img: imgBaskets, icon: Package, name: "Kits personalizados de regalo", desc: "Repite ventas con clientes fieles." },
  ];
  return (
    <section id="aprender" className="bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Qué aprenderás</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Productos que las personas <span className="text-gradient-gold">compran todos los días</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Desliza para descubrir 9 categorías de manualidades con demanda comprobada.
          </p>
        </div>
      </div>

      <ProductsCarousel products={products} />
    </section>
  );
}

function ProductsCarousel({
  products,
}: {
  products: {
    img: string;
    icon: React.ComponentType<{ className?: string }>;
    name: string;
    desc: string;
  }[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-carousel-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative mt-12">
      <div
        ref={scrollerRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-6 md:px-[max(1.25rem,calc((100vw-72rem)/2))]"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map(({ img, icon: Icon, name, desc }) => (
          <article
            key={name}
            data-carousel-card
            className="card-premium relative w-[85%] shrink-0 snap-center overflow-hidden sm:w-[60%] md:w-[45%] lg:w-[32%]"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={img}
                alt={name}
                loading="lazy"
                width={800}
                height={600}
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-semibold">{name}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-2 flex max-w-6xl items-center justify-between px-5">
        <p className="text-xs text-muted-foreground">Arrastra o usa las flechas →</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Anterior"
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-[var(--shadow-soft)] transition hover:border-[color-mix(in_oklab,var(--gold)_60%,transparent)] hover:bg-[var(--gold-soft)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Siguiente"
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-[var(--shadow-soft)] transition hover:border-[color-mix(in_oklab,var(--gold)_60%,transparent)] hover:bg-[var(--gold-soft)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}


function AlsoLearn() {
  const items = [
    { icon: Wallet, t: "Cómo calcular tus costos" },
    { icon: TrendingUp, t: "Cómo fijar precios correctamente" },
    { icon: Sparkles, t: "Cómo obtener ganancias reales" },
    { icon: Instagram, t: "Cómo vender por Instagram" },
    { icon: Facebook, t: "Cómo vender por Facebook" },
    { icon: MessageCircle, t: "Cómo vender por WhatsApp" },
    { icon: Music2, t: "Cómo vender por TikTok" },
    { icon: Users, t: "Cómo conseguir clientes todos los meses" },
    { icon: Award, t: "Cómo crear una marca rentable" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">También aprenderás</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Todo lo necesario para <span className="text-gradient-gold">vender de verdad</span>
        </h2>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, t }) => (
          <div key={t} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-[color-mix(in_oklab,var(--gold)_50%,transparent)]">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-medium">{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { icon: Home, t: "Trabaja desde casa" },
    { icon: Wallet, t: "Baja inversión inicial" },
    { icon: Sparkles, t: "Aprende desde cero" },
    { icon: Clock, t: "Horarios flexibles" },
    { icon: TrendingUp, t: "Productos con alta demanda" },
    { icon: Gift, t: "Genera ingresos extra" },
    { icon: Palette, t: "Convierte tu hobby en negocio" },
    { icon: InfinityIcon, t: "Acceso de por vida" },
    { icon: RefreshCw, t: "Actualizaciones gratuitas" },
  ];
  return (
    <section id="beneficios" className="bg-[var(--cream)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">Beneficios</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Un negocio a tu ritmo, con tus reglas
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, t }) => (
            <div key={t} className="card-premium flex items-center gap-4 p-5">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[var(--gold-soft)] to-transparent text-[color-mix(in_oklab,var(--gold)_75%,black)]">
                <Icon className="h-5 w-5" />
              </div>
              <span className="font-semibold">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const basic = [
    "Curso completo de Velas Artesanales",
    "Curso completo de Artesanías en Madera",
    "Curso completo de Decoración para Fiestas",
    "Curso completo de Cestas de Regalo",
    "Más de 100 clases en video",
    "Lista completa de materiales",
    "Guías paso a paso",
    "Acceso inmediato",
    "Acceso de por vida",
    "Actualizaciones gratuitas",
  ];

  const premiumGroups = [
    {
      title: "Más contenido exclusivo",
      icon: BookOpen,
      items: [
        "Nuevos proyectos y técnicas avanzadas",
        "Moldes y plantillas listas para usar",
        "Lista de proveedores recomendados",
        "Certificado digital",
      ],
    },
    {
      title: "Herramientas para vender más",
      icon: Calculator,
      items: [
        "Calculadora automática de ganancias",
        "Plantilla para calcular costos",
        "Plantilla para fijar precios",
        "Control financiero",
      ],
    },
    {
      title: "Marketing y ventas",
      icon: Megaphone,
      items: [
        "Guía para vender por WhatsApp",
        "Guía para Facebook Marketplace",
        "Estrategias para TikTok",
        "Calendario de contenido (365 días)",
        "Más de 500 ideas para redes sociales",
      ],
    },
    {
      title: "Bonos Premium",
      icon: Gift,
      items: [
        "Pack de diseños editables",
        "E-book de Marketing Digital",
        "E-book de Branding",
        "E-book de Fotografía de Productos",
        "Acceso prioritario a futuras actualizaciones",
      ],
    },
  ];

  return (
    <section id="planes" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Elige tu plan</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Comienza hoy con la <span className="text-gradient-gold">inversión más baja</span> del mercado
        </h2>
        <p className="mt-4 text-muted-foreground">Pago único. Sin mensualidades. Acceso de por vida.</p>
      </div>

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-2">
        {/* Plan Básico */}
        <div className="card-premium relative flex flex-col p-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Plan Básico
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-display text-5xl font-bold">US$ 9.90</span>
            <div className="flex flex-col items-start">
              <span className="text-sm text-muted-foreground line-through">US$ 49.90</span>
              <span className="rounded-full bg-[color-mix(in_oklab,var(--primary)_15%,transparent)] px-2 py-0.5 text-xs font-bold text-primary">80% OFF</span>
            </div>
          </div>
          <span className="text-sm text-muted-foreground">pago único</span>
          <p className="mt-2 text-sm text-muted-foreground">Ideal para comenzar tu negocio de manualidades.</p>
          <ul className="mt-8 flex-1 space-y-3">
            {basic.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href="https://pay.hotmart.com/O106678133R?bid=1784055634661"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackMetaEvent("InitiateCheckout", {
                customData: { content_name: "Plan Básico", value: 9.9, currency: "USD" },
              })
            }
            className="btn-ghost-gold mt-8 w-full"
          >
            Quiero empezar hoy
          </a>
        </div>

        {/* Plan Premium */}
        <div className="relative flex flex-col rounded-[1.5rem] border-2 border-[color-mix(in_oklab,var(--gold)_65%,transparent)] bg-gradient-to-b from-[var(--gold-soft)]/40 to-card p-8 shadow-[var(--shadow-gold)]">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--gold)] to-[oklch(0.68_0.15_65)] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[oklch(0.15_0.01_260)] shadow-lg">
            🔥 Más vendido
          </div>
          <div className="text-xs font-semibold uppercase tracking-widest text-[color-mix(in_oklab,var(--gold)_75%,black)]">
            Plan Premium
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-display text-5xl font-bold">US$ 27.90</span>
            <div className="flex flex-col items-start">
              <span className="text-sm text-muted-foreground line-through">US$ 149.90</span>
              <span className="rounded-full bg-[color-mix(in_oklab,var(--gold)_20%,transparent)] px-2 py-0.5 text-xs font-bold text-[color-mix(in_oklab,var(--gold)_80%,black)]">81% OFF</span>
            </div>
          </div>
          <span className="text-sm text-muted-foreground">pago único</span>
          <p className="mt-2 text-sm text-muted-foreground">
            Todo lo del Plan Básico, más herramientas para escalar tu marca.
          </p>

          <div className="mt-6 rounded-2xl border border-[color-mix(in_oklab,var(--gold)_40%,transparent)] bg-[var(--gold-soft)]/30 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[color-mix(in_oklab,var(--gold)_70%,black)]">
              <Crown className="h-4 w-4" />
              Todo lo del Plan Básico incluido
            </div>
          </div>

          <div className="mt-6 grid flex-1 gap-6 sm:grid-cols-2">
            {premiumGroups.map(({ title, icon: Icon, items }) => (
              <div key={title}>
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <div className="grid h-7 w-7 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--gold)_25%,transparent)] text-[color-mix(in_oklab,var(--gold)_80%,black)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  {title}
                </div>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <a
            href="https://pay.hotmart.com/L106677923D?bid=1784055663187"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackMetaEvent("InitiateCheckout", {
                customData: { content_name: "Plan Premium", value: 27.9, currency: "USD" },
              })
            }
            className="btn-cta mt-8 w-full"
          >
            Quiero el Plan Premium <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-3 text-center text-xs text-muted-foreground">Pago seguro · Acceso inmediato</p>
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="mx-auto max-w-4xl px-5 pb-10">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[color-mix(in_oklab,var(--gold)_45%,transparent)] bg-gradient-to-br from-[var(--cream)] to-card p-8 shadow-[var(--shadow-soft)] md:p-12">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[var(--gold)] to-[oklch(0.68_0.15_65)] text-primary-foreground shadow-[var(--shadow-gold)]">
            <ShieldCheck className="h-12 w-12" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Garantía incondicional de 7 días
            </h3>
            <p className="mt-3 text-muted-foreground">
              Prueba el curso sin ningún riesgo. Si por cualquier motivo no cumple
              tus expectativas, solicita el reembolso completo dentro de los
              primeros 7 días. Compra con total tranquilidad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      name: "María Fernanda Restrepo",
      city: "Medellín, Antioquia",
      photo: "https://randomuser.me/api/portraits/women/68.jpg",
      text:
        "En menos de un mes ya estaba vendiendo mis velas aromáticas por WhatsApp. Nunca pensé que algo hecho con mis manos pudiera darme tanto ingreso. ¡Gracias, mil gracias!",
    },
    {
      name: "Luisa Gómez Cárdenas",
      city: "Bogotá D.C.",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
      text:
        "Soy mamá de dos y necesitaba algo desde casa. Con las cestas de regalo empecé a ganar mis primeros pesitos en la primera semana. El paso a paso es súper claro.",
    },
    {
      name: "Daniela Ospina Muñoz",
      city: "Cali, Valle del Cauca",
      photo: "https://randomuser.me/api/portraits/women/65.jpg",
      text:
        "Lo que más me encantó fueron las plantillas para calcular precios. Antes regalaba mi trabajo, ahora cobro lo justo y mis clientas vuelven felices.",
    },
    {
      name: "Andrea Vargas Ríos",
      city: "Barranquilla, Atlántico",
      photo: "https://randomuser.me/api/portraits/women/12.jpg",
      text:
        "Empecé con la decoración para fiestas infantiles y ya tengo pedidos para todo el mes. La guía de TikTok me disparó las ventas. ¡Recomendadísimo!",
    },
    {
      name: "Catalina Herrera Salazar",
      city: "Bucaramanga, Santander",
      photo: "https://randomuser.me/api/portraits/women/33.jpg",
      text:
        "Me encantó lo bien explicado que está todo. Hice mi primer pedido de tazas personalizadas y las clientas quedaron enamoradas. Ya voy por el segundo lote.",
    },
    {
      name: "Juliana Patiño Álvarez",
      city: "Pereira, Risaralda",
      photo: "https://randomuser.me/api/portraits/women/90.jpg",
      text:
        "Invertí muy poquito y hoy tengo mi propio emprendimiento desde casa. Es la mejor decisión que he tomado este año. Vale cada peso.",
    },
  ];

  return (
    <section id="testimonios" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
          Historias reales
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold leading-tight md:text-5xl">
          Mujeres que ya están{" "}
          <span className="text-gradient-gold">generando ingresos</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Miles de mujeres ya transformaron su creatividad en un negocio rentable
          desde casa. Estas son algunas de sus historias.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <article
            key={t.name}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-gold)]"
          >
            <div className="flex items-center gap-1 text-[var(--gold)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
              “{t.text}”
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
              <img
                src={t.photo}
                alt={`Foto de ${t.name}`}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-[color-mix(in_oklab,var(--gold)_60%,transparent)]"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{t.name}</p>
                <p className="truncate text-xs text-muted-foreground">{t.city}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}



function Faq() {
  const items = [
    {
      q: "¿Necesito experiencia previa?",
      a: "No. Todo está explicado paso a paso, ideal para principiantes absolutos.",
    },
    {
      q: "¿Recibo el material de inmediato?",
      a: "Sí. Acceso instantáneo a la plataforma inmediatamente después de tu compra.",
    },
    {
      q: "¿Funciona si nunca he hecho manualidades?",
      a: "Sí. El método está pensado especialmente para quien empieza desde cero.",
    },
    {
      q: "¿Tiene garantía?",
      a: "Sí. Cuentas con 7 días de garantía incondicional para pedir el reembolso.",
    },
  ];
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-20 md:py-28">
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-primary">Preguntas frecuentes</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Resolvemos tus dudas</h2>
      </div>
      <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
        {items.map((it) => (
          <details key={it.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-4">
              <span className="font-display text-lg font-semibold">{it.q}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-muted-foreground">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section
      id="final"
      className="relative overflow-hidden bg-gradient-to-br from-[oklch(0.15_0.01_260)] to-[oklch(0.22_0.02_260)]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, color-mix(in oklab, var(--gold) 40%, transparent), transparent 45%), radial-gradient(circle at 80% 70%, color-mix(in oklab, var(--primary) 45%, transparent), transparent 50%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center text-[oklch(0.99_0_0)] md:py-32">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--gold)]">Empieza hoy</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
          No esperes más para generar tu propio ingreso… con{" "}
          <span className="text-gradient-gold">tus propias manos.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base text-[oklch(0.85_0.01_260)]">
          Empieza hoy mismo y descubre cómo convertir tu creatividad en una
          fuente real de ingresos.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4">
          <a href="#planes" className="btn-cta text-base">
            Quiero mi acceso ahora <ArrowRight className="h-4 w-4" />
          </a>
          <div className="flex items-center gap-2 text-xs text-[oklch(0.8_0.01_260)]">
            <ShieldCheck className="h-4 w-4 text-[var(--gold)]" />
            Compra 100% segura · Garantía de 7 días
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 md:flex-row">
        <Logo />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} ManosQueGanan. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
