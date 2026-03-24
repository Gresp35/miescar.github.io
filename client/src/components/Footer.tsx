/*
 * MiES CAR – Footer
 * Design: Showroom Midnight – minimal footer with branding
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { MapPin, Phone, MessageCircle } from "lucide-react";

const navLinks = [
  { key: "nav.services", href: "#services" },
  { key: "nav.gallery", href: "#gallery" },
  { key: "nav.reviews", href: "#reviews" },
  { key: "nav.location", href: "#location" },
  { key: "nav.contact", href: "#contact" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display text-2xl font-bold text-foreground">
                Mi<span className="text-primary">ES</span>
              </span>
              <span className="font-heading text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Car
              </span>
            </div>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/905447961000"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-border hover:border-green-500/50 hover:text-green-500 text-muted-foreground transition-all"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:+905447961000"
                className="p-2.5 rounded-lg border border-border hover:border-primary/50 hover:text-primary text-muted-foreground transition-all"
              >
                <Phone size={16} />
              </a>
              <a
                href="https://maps.app.goo.gl/PyQFdnxVocR2qz1aA"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-border hover:border-blue-500/50 hover:text-blue-500 text-muted-foreground transition-all"
              >
                <MapPin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              {t("nav.services")}
            </h4>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t(link.key)}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              {t("nav.contact")}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {t("location.address")}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary shrink-0" />
                <a href="tel:+905447961000" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">
                  0544 796 10 00
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} MiES CAR. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
