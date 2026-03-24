/*
 * MiES CAR – Location Section
 * Design: Showroom Midnight – map embed with info card overlay
 * Glass morphism info panel, working hours
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { MapPin, Clock, Navigation, Phone } from "lucide-react";

export default function Location() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const mapFilter = theme === "dark"
    ? "grayscale(80%) contrast(1.1) brightness(0.7) invert(1) hue-rotate(180deg)"
    : "grayscale(20%) contrast(1.05)";

  return (
    <section id="location" className="section-spacing relative overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-primary" />
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-primary font-semibold">
              {t("nav.location")}
            </span>
            <div className="w-10 h-[2px] bg-primary" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("location.title")}
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-xl mx-auto">
            {t("location.subtitle")}
          </p>
        </motion.div>

        {/* Map + Info */}
        <div className="space-y-6">
          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden border border-border/50"
          >
            <div className="aspect-[16/9] md:aspect-[21/9]">
              <iframe
                src="https://www.google.com/maps?q=MiES+CAR,+Ata+Sanayi+Sitesi,+K%C3%BC%C3%A7%C3%BCk+%C3%87i%C4%9Fli,+8780%2F27.+Sk.+No:74,+35000+%C3%87i%C4%9Fli%2F%C4%B0zmir&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: mapFilter, transition: "filter 0.5s ease" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MiES CAR Location"
              />
            </div>

            {/* Info Card Overlay - Desktop Only */}
            <div className="hidden md:block absolute bottom-8 left-8 right-auto max-w-sm">
              <div className="glass rounded-2xl p-6 space-y-5">
                {/* Address */}
                <div className="flex gap-3">
                  <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-heading text-sm font-semibold text-foreground mb-1">MiES CAR</div>
                    <div className="font-sans text-xs text-muted-foreground leading-relaxed">
                      {t("location.address")}
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex gap-3">
                  <Clock size={20} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-heading text-sm font-semibold text-foreground mb-1">
                      {t("location.workingHours")}
                    </div>
                    <div className="font-sans text-xs text-muted-foreground space-y-0.5">
                      <div>{t("location.weekdays")}: {t("location.hours")}</div>
                      <div>{t("location.sunday")}: {t("location.closed")}</div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <a
                    href="https://maps.app.goo.gl/6UMipth1F81Q37cv7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-full font-heading text-xs font-semibold glow-red transition-transform hover:scale-105"
                  >
                    <Navigation size={14} />
                    {t("location.getDirections")}
                  </a>
                  <a
                    href="tel:+905447961000"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border rounded-full font-heading text-xs font-semibold text-foreground hover:border-primary/50 transition-all"
                  >
                    <Phone size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info Card - Mobile Only (Below Map) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:hidden"
          >
            <div className="glass rounded-2xl p-6 space-y-5">
              {/* Address */}
              <div className="flex gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-heading text-sm font-semibold text-foreground mb-1">MiES CAR</div>
                  <div className="font-sans text-xs text-muted-foreground leading-relaxed">
                    {t("location.address")}
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-3">
                <Clock size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-heading text-sm font-semibold text-foreground mb-1">
                    {t("location.workingHours")}
                  </div>
                  <div className="font-sans text-xs text-muted-foreground space-y-0.5">
                    <div>{t("location.weekdays")}: {t("location.hours")}</div>
                    <div>{t("location.sunday")}: {t("location.closed")}</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <a
                  href="https://maps.app.goo.gl/6UMipth1F81Q37cv7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-full font-heading text-xs font-semibold glow-red transition-transform hover:scale-105"
                >
                  <Navigation size={14} />
                  {t("location.getDirections")}
                </a>
                <a
                  href="tel:+905447961000"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border border-border rounded-full font-heading text-xs font-semibold text-foreground hover:border-primary/50 transition-all"
                >
                  <Phone size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
