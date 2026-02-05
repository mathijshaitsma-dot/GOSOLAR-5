import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Familie Jansen",
    location: "Enschede",
    rating: 5,
    text: "Uitstekende service van begin tot eind. Het team was professioneel, vriendelijk en de installatie was binnen een dag klaar. We besparen nu flink op onze energierekening!",
  },
  {
    name: "Mark de Vries",
    location: "Hengelo",
    rating: 5,
    text: "Eerlijk advies zonder opdringerig te zijn. Ze dachten echt mee over de beste oplossing voor ons dak. Zeer tevreden met het resultaat.",
  },
  {
    name: "Bakkerij Groot",
    location: "Oldenzaal",
    rating: 5,
    text: "Als ondernemer wilde ik verduurzamen én besparen. GoSolar heeft ons perfect geholpen met een installatie die past bij ons bedrijfspand.",
  },
];

export const TestimonialsSection = () => {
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
            Klantbeoordelingen
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Wat Onze Klanten Zeggen
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ontdek waarom honderden huishoudens en bedrijven in Twente kiezen
            voor GoSolar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="h-full">
                <CardContent className="p-8">
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  <p className="text-foreground leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
