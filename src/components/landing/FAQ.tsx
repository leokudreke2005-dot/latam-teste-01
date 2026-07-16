import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "A partir de qual idade funciona?", a: "Temos trilhas a partir dos 0 anos com estímulos sensoriais até atividades completas de leitura e escrita para 10 anos." },
  { q: "Eu não tenho experiência. Consigo aplicar?", a: "Sim! Tudo é passo a passo, com explicação simples. Mães sem nenhuma experiência relatam ótimos resultados em poucos dias." },
  { q: "Quanto tempo por dia preciso dedicar?", a: "De 10 a 20 minutos por dia já são suficientes para uma evolução real e consistente." },
  { q: "É mensalidade?", a: "Não. O Plano Completo é pagamento único com acesso vitalício a todas as atualizações." },
  { q: "Como recebo o acesso?", a: "Logo após a confirmação do pagamento você recebe um e-mail com seu login e acesso imediato a tudo." },
  { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia incondicional. Se não amar, devolvemos 100% do valor — sem perguntas." },
];

export function FAQ() {
  return (
    <section className="py-20 md:py-28 surface-soft">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">Perguntas frequentes</h2>
          <p className="mt-4 text-muted-foreground text-lg">Tirando suas dúvidas com carinho.</p>
        </div>
        <div className="mt-12 card-floaty p-2 md:p-4">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`i-${i}`} className="px-4">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
