import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import installationTeam from "@/assets/installation-team.jpg";

const benefits = [
  "Gecertificeerde en ervaren installateurs",
  "Gebruik van A-merk zonnepanelen",
  "Plaatsing binnen 2 weken na akkoord",
  "Volledige ontzorging van A tot Z",
  "Hulp bij subsidieaanvragen",
  "Flexibele financieringsopties",
];

export const BenefitsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-medium">
              <img
                src={installationTeam}
                alt="Professioneel installatieteam"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-card rounded-xl shadow-medium p-6 border border-border"
            >
              <div className="text-center">
                <span className="text-4xl font-bold text-primary">500+</span>
                <p className="text-muted-foreground text-sm mt-1">
                  Tevreden klanten
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Waarom GoSolar
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Uw Lokale Partner voor Zonne-energie
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Als lokaal bedrijf uit Enschede kennen wij de regio en onze
              klanten persoonlijk. Wij geloven in persoonlijk contact, eerlijk
              advies en vakmanschap waar u op kunt vertrouwen.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </motion.li>
              ))}
            </ul>

            <Button asChild size="lg">
              <Link to="/over-ons">
                Leer Ons Kennen
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
