import { motion } from "framer-motion";
import { CTASection } from "@/components/home/CTASection";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, MapPin, Heart, Shield, Zap } from "lucide-react";
import installationTeam from "@/assets/installation-team.jpg";

const values = [
  {
    icon: Heart,
    title: "Persoonlijke Aandacht",
    description:
      "Elk project is uniek. Wij nemen de tijd om uw wensen te begrijpen en bieden advies op maat.",
  },
  {
    icon: Shield,
    title: "Betrouwbaarheid",
    description:
      "Wat wij beloven, maken wij waar. Transparante prijzen, eerlijk advies en afspraken nakomen.",
  },
  {
    icon: Award,
    title: "Vakmanschap",
    description:
      "Onze monteurs zijn gecertificeerd en ervaren. Wij leveren kwaliteit waar u op kunt vertrouwen.",
  },
  {
    icon: MapPin,
    title: "Lokaal Betrokken",
    description:
      "Als Twents bedrijf kennen wij de regio. We zijn altijd dichtbij voor service en ondersteuning.",
  },
  {
    icon: Zap,
    title: "Duurzaamheid",
    description:
      "Wij geloven in een groene toekomst en helpen u graag met de overstap naar schone energie.",
  },
  {
    icon: Users,
    title: "Klantgericht",
    description:
      "Uw tevredenheid staat voorop. Wij stoppen niet totdat u volledig tevreden bent.",
  },
];

const stats = [
  { value: "500+", label: "Tevreden Klanten" },
  { value: "8+", label: "Jaar Ervaring" },
  { value: "15.000+", label: "Panelen Geïnstalleerd" },
  { value: "4.9", label: "Gemiddelde Beoordeling" },
];

const OverOns = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 gradient-hero">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground font-semibold text-sm mb-6">
              Over GoSolar
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
              Uw Lokale Partner in Zonne-energie
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/80 leading-relaxed">
              GoSolar is een Twents familiebedrijf met passie voor duurzame
              energie. Wij helpen huishoudens en bedrijven in Enschede en
              omstreken met de overstap naar zonnepanelen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Ons Verhaal
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  GoSolar is in 2017 opgericht vanuit een simpele overtuiging:
                  iedereen verdient toegang tot betaalbare, duurzame energie.
                  Wat begon als een klein bedrijf in Enschede is uitgegroeid
                  tot een vertrouwde naam in heel Twente.
                </p>
                <p>
                  Als lokaal bedrijf kennen wij onze klanten persoonlijk. We
                  geloven niet in agressieve verkooptechnieken of opdringerige
                  telefoontjes. Wij geloven in eerlijk advies, kwaliteit en
                  een handdruk die iets betekent.
                </p>
                <p>
                  Inmiddels hebben wij meer dan 500 huishoudens en bedrijven
                  geholpen met de overstap naar zonne-energie. En we zijn nog
                  lang niet klaar – samen bouwen we aan een duurzamer Twente.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={installationTeam}
                alt="GoSolar installatieteam"
                className="rounded-2xl shadow-medium w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 gradient-hero">
        <div className="container-section">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <span className="text-4xl sm:text-5xl font-bold text-accent">
                  {stat.value}
                </span>
                <p className="text-primary-foreground/80 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Onze Waarden
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Waar Wij Voor Staan
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="elevated" className="h-full">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mx-auto mb-6 shadow-primary">
                      <value.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Werkgebied
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Actief in Heel Twente
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Vanuit ons kantoor in Enschede bedienen wij de hele regio
              Twente. Of u nu woont in Enschede, Hengelo, Almelo, Oldenzaal,
              Borne, Haaksbergen of omstreken – wij komen graag bij u langs
              voor een vrijblijvend adviesgesprek.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Enschede",
                "Hengelo",
                "Almelo",
                "Oldenzaal",
                "Borne",
                "Haaksbergen",
                "Losser",
                "Wierden",
                "Tubbergen",
                "Dinkelland",
              ].map((city) => (
                <span
                  key={city}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                >
                  {city}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
};

export default OverOns;
