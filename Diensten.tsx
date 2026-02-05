import { motion } from "framer-motion";
import { CTASection } from "@/components/home/CTASection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Sun,
  Wrench,
  LineChart,
  Shield,
  ClipboardCheck,
  Truck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import solarAerial from "@/assets/solar-aerial.jpg";

const services = [
  {
    icon: Sun,
    title: "Zonnepanelen Installatie",
    description:
      "Professionele installatie van hoogwaardige A-merk zonnepanelen. Wij werken met de beste merken zoals SunPower, Longi en JA Solar. Geschikt voor elk daktype: schuin, plat, of met dakpannen.",
    features: [
      "A-merk zonnepanelen",
      "Alle daktypen",
      "Nette kabelafwerking",
      "Optimale dakindeling",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Gratis Advies & Offerte",
    description:
      "Vrijblijvend adviesgesprek bij u thuis of via videobellen. Wij bekijken uw dak, bespreken uw wensen en berekenen de exacte besparing. Binnen 48 uur ontvangt u een heldere offerte.",
    features: [
      "Thuisbezoek of online",
      "Dakanalyse",
      "Besparingsberekening",
      "Offerte binnen 48 uur",
    ],
  },
  {
    icon: LineChart,
    title: "Monitoring Systeem",
    description:
      "Houd uw energieopbrengst in de gaten met onze handige monitoring app. Zie in real-time hoeveel stroom uw panelen produceren en volg uw besparing per dag, maand of jaar.",
    features: [
      "Real-time inzicht",
      "Mobiele app",
      "Opbrengstrapportages",
      "Storingsmeldingen",
    ],
  },
  {
    icon: Shield,
    title: "Garantie & Verzekering",
    description:
      "Uitgebreide garanties voor uw gemoedsrust. 25 jaar productgarantie op panelen, 10 jaar op omvormer en 5 jaar installatiegarantie. Alles verzekerd tegen schade.",
    features: [
      "25 jaar paneelgarantie",
      "10 jaar omvormergarantie",
      "5 jaar installatiegarantie",
      "Volledige verzekering",
    ],
  },
  {
    icon: Wrench,
    title: "Onderhoud & Service",
    description:
      "Optioneel onderhoudscontract voor zorgeloos genieten van uw zonnepanelen. Jaarlijkse inspectie, reiniging indien nodig en directe hulp bij storingen.",
    features: [
      "Jaarlijkse inspectie",
      "Reiniging",
      "Storingsdienst",
      "Reparaties",
    ],
  },
  {
    icon: Truck,
    title: "Snelle Plaatsing",
    description:
      "Na akkoord op de offerte gaan wij direct aan de slag. Gemiddeld plannen wij de installatie binnen 2 weken in. De installatie zelf duurt meestal slechts 1-2 dagen.",
    features: [
      "Installatie binnen 2 weken",
      "1-2 dagen werk",
      "Flexibele planning",
      "Netjes opgeleverd",
    ],
  },
];

const process = [
  {
    step: 1,
    title: "Gratis Adviesgesprek",
    description:
      "We bespreken uw wensen en bekijken de mogelijkheden voor uw dak.",
  },
  {
    step: 2,
    title: "Offerte op Maat",
    description:
      "U ontvangt binnen 48 uur een heldere offerte met exacte besparingen.",
  },
  {
    step: 3,
    title: "Installatie",
    description:
      "Onze gecertificeerde monteurs installeren de panelen vakkundig.",
  },
  {
    step: 4,
    title: "Genieten & Besparen",
    description: "Uw panelen zijn direct actief en u begint met besparen!",
  },
];

const Diensten = () => {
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
              Onze Diensten
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
              Complete Zonnepanelen Service
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/80 leading-relaxed">
              Van eerste advies tot onderhoud na installatie: GoSolar biedt
              alles wat u nodig heeft voor een zorgeloze overstap naar
              zonne-energie.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="elevated" className="h-full">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-6 shadow-primary">
                      <service.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-foreground"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Hoe werkt het
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              In 4 Stappen naar Zonne-energie
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-6 shadow-glow">
                  <span className="text-2xl font-bold text-accent-foreground">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Hoogwaardige Zonnepanelen voor Elk Dak
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Wij installeren uitsluitend A-merk zonnepanelen van
                gerenommeerde fabrikanten. Of u nu een schuin dak heeft met
                dakpannen, een plat dak of een andere dakconstructie: wij
                hebben altijd een passende oplossing.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Onze ervaren monteurs zorgen voor een perfecte installatie die
                niet alleen efficiënt is, maar ook esthetisch verantwoord. De
                panelen worden netjes geïntegreerd in uw dak.
              </p>
              <Button asChild size="lg">
                <Link to="/contact">
                  Vraag een Adviesgesprek Aan
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={solarAerial}
                alt="Zonnepanelen op dak van bovenaf"
                className="rounded-2xl shadow-medium w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
};

export default Diensten;
