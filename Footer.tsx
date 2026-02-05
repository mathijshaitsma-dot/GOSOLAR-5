import { Link } from "react-router-dom";
import { Sun, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-section py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
                <Sun className="w-6 h-6 text-accent-foreground" />
              </div>
              <span className="text-2xl font-bold">GoSolar</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Uw lokale specialist voor zonnepanelen in Enschede en omstreken.
              Duurzame energie, persoonlijke service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Snelle Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/diensten", label: "Diensten" },
                { href: "/over-ons", label: "Over Ons" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Diensten</h4>
            <ul className="space-y-3">
              {[
                "Zonnepanelen Installatie",
                "Advies & Offerte",
                "Monitoring",
                "Onderhoud & Service",
              ].map((service) => (
                <li
                  key={service}
                  className="text-primary-foreground/70 text-sm"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Hengelosestraat 100
                  <br />
                  7514 AJ Enschede
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a
                  href="tel:+31534000000"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  053 400 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a
                  href="mailto:info@gosolar.nl"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                >
                  info@gosolar.nl
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © 2025 GoSolar. Alle rechten voorbehouden.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-primary-foreground/50 text-sm">
                Werkgebied: Enschede • Hengelo • Almelo • Oldenzaal • Twente
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
