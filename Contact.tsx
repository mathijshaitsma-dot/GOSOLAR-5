import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Telefoon",
    value: "053 400 0000",
    href: "tel:+31534000000",
  },
  {
    icon: Mail,
    title: "E-mail",
    value: "info@gosolar.nl",
    href: "mailto:info@gosolar.nl",
  },
  {
    icon: MapPin,
    title: "Adres",
    value: "Hengelosestraat 100, 7514 AJ Enschede",
  },
  {
    icon: Clock,
    title: "Openingstijden",
    value: "Ma-Vr: 8:00-18:00",
  },
];

const benefits = [
  "Binnen 48 uur reactie",
  "Vrijblijvend en gratis",
  "Persoonlijk advies",
  "Eerlijke offerte",
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    roofType: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Aanvraag ontvangen! ✓",
      description:
        "Bedankt voor uw aanvraag. Wij nemen binnen 48 uur contact met u op.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      roofType: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
              Vraag Uw Gratis Offerte Aan
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/80 leading-relaxed">
              Benieuwd hoeveel u kunt besparen met zonnepanelen? Vul het
              formulier in en wij nemen binnen 48 uur contact met u op voor
              een vrijblijvend adviesgesprek.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-background">
        <div className="container-section">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <Card variant="elevated">
                <CardContent className="p-8 sm:p-10">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Offerte Aanvragen
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Vul onderstaand formulier in en wij nemen snel contact met
                    u op.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">
                          Naam <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Uw volledige naam"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">
                          E-mailadres{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="uw@email.nl"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">
                          Telefoonnummer{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="06 1234 5678"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="roofType">Type dak</Label>
                        <Select
                          value={formData.roofType}
                          onValueChange={(value) =>
                            setFormData((prev) => ({
                              ...prev,
                              roofType: value,
                            }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecteer daktype" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="schuin-pannen">
                              Schuin dak met dakpannen
                            </SelectItem>
                            <SelectItem value="schuin-leien">
                              Schuin dak met leien
                            </SelectItem>
                            <SelectItem value="plat">Plat dak</SelectItem>
                            <SelectItem value="anders">Anders</SelectItem>
                            <SelectItem value="onbekend">
                              Weet ik niet
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Adres</Label>
                      <Input
                        id="address"
                        name="address"
                        placeholder="Straat, huisnummer, postcode, plaats"
                        value={formData.address}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Opmerkingen</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Heeft u specifieke vragen of wensen? Laat het ons weten..."
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full sm:w-auto"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Versturen..."
                      ) : (
                        <>
                          Offerte Aanvragen
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Benefits */}
              <Card variant="feature">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    Waarom een offerte aanvragen?
                  </h3>
                  <ul className="space-y-4">
                    {benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-3 text-foreground"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card variant="elevated">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    Direct contact
                  </h3>
                  <ul className="space-y-6">
                    {contactInfo.map((item) => (
                      <li key={item.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                          <item.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            {item.title}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="font-medium text-foreground hover:text-primary transition-colors"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="font-medium text-foreground">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
