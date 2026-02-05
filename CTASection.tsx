import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-24 gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-2xl" />

      <div className="container-section relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Klaar om te Besparen op Energie?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-10 leading-relaxed">
            Vraag vandaag nog een gratis offerte aan en ontdek hoeveel u kunt
            besparen met zonnepanelen. Vrijblijvend advies, zonder
            verplichtingen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="accent" size="xl">
              <Link to="/contact">
                Gratis Offerte Aanvragen
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <a href="tel:+31534000000">
                <Phone className="w-5 h-5" />
                Bel Ons Direct
              </a>
            </Button>
          </div>

          <p className="mt-8 text-primary-foreground/60 text-sm">
            Of bel ons op{" "}
            <a
              href="tel:+31534000000"
              className="text-primary-foreground underline"
            >
              053 400 0000
            </a>{" "}
            · Ma-Vr 8:00-18:00
          </p>
        </motion.div>
      </div>
    </section>
  );
};
