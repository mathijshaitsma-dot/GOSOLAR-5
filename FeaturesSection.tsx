import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Wrench, LineChart, Shield } from "lucide-react";

const features = [
  {
    icon: Sun,
    title: "Zonnepanelen Installatie",
    description:
      "Professionele installatie van hoogwaardige zonnepanelen op uw dak. Geschikt voor elk daktype.",
  },
  {
    icon: Wrench,
    title: "Advies op Maat",
    description:
      "Gratis en vrijblijvend advies over de beste oplossing voor uw situatie en budget.",
  },
  {
    icon: LineChart,
    title: "Monitoring & Inzicht",
    description:
      "Volg uw energieopbrengst in real-time en optimaliseer uw besparing met onze monitoring app.",
  },
  {
    icon: Shield,
    title: "Garantie & Onderhoud",
    description:
      "Uitgebreide garantie op panelen en installatie, plus optioneel onderhoudscontract.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 gradient-light">
      <div className="container-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Onze Diensten
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Complete Zonnepanelen Service
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Van advies tot installatie en onderhoud: GoSolar biedt een volledig
            pakket voor uw overstap naar zonne-energie.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="h-full">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-6 shadow-primary">
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
