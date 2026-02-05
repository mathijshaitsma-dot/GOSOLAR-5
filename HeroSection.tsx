import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/hero-solar.jpg";

const benefits = [
  "Bespaar tot 70% op uw energierekening",
  "Binnen 2 weken geïnstalleerd",
  "25 jaar garantie op panelen",
];

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern huis met zonnepanelen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
      </div>

      <div className="container-section relative z-10 py-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent font-semibold text-sm mb-6">
              🌞 Zonnepanelen specialist in Twente
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6"
          >
            Bespaar op Energie met{" "}
            <span className="text-accent">Zonnepanelen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-primary-foreground/80 mb-8 leading-relaxed"
          >
            GoSolar helpt particulieren en bedrijven in Enschede en omstreken
            met professionele installatie van zonnepanelen. Persoonlijk advies,
            snelle plaatsing en uitstekende service.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3 mb-10"
          >
            {benefits.map((benefit, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-primary-foreground/90"
              >
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button asChild variant="accent" size="xl">
              <Link to="/contact">
                Gratis Offerte Aanvragen
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <Link to="/diensten">Onze Diensten</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
