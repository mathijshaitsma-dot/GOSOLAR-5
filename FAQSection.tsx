import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Hoeveel kan ik besparen met zonnepanelen?",
    answer:
      "De besparing hangt af van uw huidige energieverbruik, het aantal panelen en de oriëntatie van uw dak. Gemiddeld besparen onze klanten 50-70% op hun energierekening. Bij een gratis adviesgesprek berekenen we de exacte besparing voor uw situatie.",
  },
  {
    question: "Hoe lang duurt de installatie?",
    answer:
      "De installatie zelf duurt meestal 1-2 dagen, afhankelijk van het aantal panelen. Vanaf uw akkoord tot de daadwerkelijke installatie duurt het gemiddeld 2 weken. We plannen de installatie op een moment dat u het beste uitkomt.",
  },
  {
    question: "Welke garantie krijg ik?",
    answer:
      "Wij bieden 25 jaar garantie op de zonnepanelen en 10 jaar op de omvormer. Daarnaast krijgt u 5 jaar garantie op de installatie. Mocht er iets mis gaan, dan staan wij direct voor u klaar.",
  },
  {
    question: "Is mijn dak geschikt voor zonnepanelen?",
    answer:
      "De meeste daken zijn geschikt voor zonnepanelen. Ideaal is een dak op het zuiden, maar ook oost-west georiënteerde daken leveren goede opbrengsten. Wij bekijken uw dak gratis en adviseren u over de mogelijkheden.",
  },
  {
    question: "Moet ik onderhoud plegen aan de zonnepanelen?",
    answer:
      "Zonnepanelen zijn vrijwel onderhoudsvrij. Regen houdt de panelen schoon. Wel raden we aan om jaarlijks de opbrengst te controleren via de monitoring app. We bieden ook optionele onderhoudscontracten voor extra zekerheid.",
  },
  {
    question: "Zijn er subsidies beschikbaar?",
    answer:
      "Ja, op dit moment kunt u profiteren van de BTW-vrijstelling op zonnepanelen voor particulieren. Daarnaast zijn er lokale subsidies beschikbaar in Enschede en omstreken. Wij helpen u met de aanvraag.",
  },
];

export const FAQSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Veelgestelde Vragen
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Alles over Zonnepanelen
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Heeft u vragen? Hier vindt u antwoorden op de meest gestelde vragen
            over zonnepanelen.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 shadow-soft"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
