/*
 * MiES CAR – CTA Banner
 * Design: Showroom Midnight – dramatic full-width CTA with red glow
 * Diagonal cut background, centered content
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CTABanner() {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.08] via-background to-primary/[0.04]" />

      {/* Decorative elements */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.45 0.2 25 / 35%) 0%, transparent 70%)",
        }}
      />

      {/* Top and bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[2px] bg-primary" />
            <span className="font-heading text-xs uppercase tracking-[0.3em] text-primary font-semibold">
              MiES CAR
            </span>
            <div className="w-8 h-[2px] bg-primary" />
          </div>

          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            {t("cta.title")}
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            {t("cta.subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="group flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-heading text-sm font-semibold glow-red transition-all duration-300 hover:scale-105"
            >
              {t("cta.bookNow")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+905447961000"
              className="flex items-center gap-3 px-8 py-4 border border-border rounded-full font-heading text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              <Phone size={16} />
              {t("cta.contactUs")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
