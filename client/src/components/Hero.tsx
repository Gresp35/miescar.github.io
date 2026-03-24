/*
 * MiES CAR – Hero Section
 * Design: Showroom Midnight – full-screen cinematic hero
 * Spot light effect, staggered text animation, stats bar
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/hero-car-654iJDU4dMCPeZXBvrUUzp.webp";

const stats = [
  { value: "6+", key: "hero.years" },
  { value: "2000+", key: "hero.customers" },
  { value: "5.0", key: "hero.rating" },
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="MiES CAR Showroom"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Dark mode overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </div>

      {/* Spot light effect */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.45 0.2 25 / 35%) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container pb-12 md:pb-24 pt-32">
        <div className="max-w-3xl">
          {/* Accent line + subtitle */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-[2px] bg-primary" />
            <span className="font-heading text-sm uppercase tracking-[0.25em] text-primary font-semibold">
              MiES CAR
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6 text-white drop-shadow-lg"
          >
            {t("hero.title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="font-sans text-lg md:text-xl text-white/70 max-w-xl mb-10 leading-relaxed"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-heading text-sm font-semibold glow-red transition-all duration-300 hover:scale-105"
            >
              {t("hero.cta")}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="flex items-center gap-3 px-8 py-4 border border-white/20 rounded-full font-heading text-sm font-semibold text-white hover:border-primary/50 hover:text-primary transition-all duration-300 backdrop-blur-sm"
            >
              {t("hero.ctaSecondary")}
            </a>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-16 md:mt-24 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl"
        >
          {stats.map((stat, i) => (
            <div key={i} className="relative pl-4 border-l-2 border-primary/40">
              <div className="font-display text-2xl md:text-4xl font-bold text-white">
                {stat.value}
              </div>
              <div className="font-sans text-xs md:text-sm text-white/60 mt-1">
                {t(stat.key)}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={20} className="text-white/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
