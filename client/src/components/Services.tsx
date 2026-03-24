/*
 * MiES CAR – Services Section
 * Design: Showroom Midnight – glass morphism cards with red accent lines
 * First 2 cards are larger (featured), remaining 3 in a row
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Sparkles, Shield, Palette, Wrench, Bath, ArrowRight } from "lucide-react";

const CERAMIC_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/ceramic-coating-3sBPAyoXLKir8wetkUqSFs.webp";
const PAINT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/paint-correction-ej8jda6cReUeEhEFbdoEJ7.webp";
const WRAP_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/vehicle-wrap-chB2eWBu3QTDCzhkjFZvZi.webp";
const CLEAN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/detail-cleaning-6mjUVHMUBunTpK5LZdkd9n.webp";

interface ServiceItem {
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
  image: string;
}

const services: ServiceItem[] = [
  {
    icon: <Sparkles size={24} />,
    titleKey: "services.paintCorrection",
    descKey: "services.paintCorrectionDesc",
    image: PAINT_IMG,
  },
  {
    icon: <Shield size={24} />,
    titleKey: "services.ceramicCoating",
    descKey: "services.ceramicCoatingDesc",
    image: CERAMIC_IMG,
  },
  {
    icon: <Palette size={24} />,
    titleKey: "services.vehicleWrapping",
    descKey: "services.vehicleWrappingDesc",
    image: WRAP_IMG,
  },
  {
    icon: <Wrench size={24} />,
    titleKey: "services.paintlessDent",
    descKey: "services.paintlessDentDesc",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80",
  },
  {
    icon: <Bath size={24} />,
    titleKey: "services.detailedCleaning",
    descKey: "services.detailedCleaningDesc",
    image: CLEAN_IMG,
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-spacing relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-primary" />
            <span className="font-heading text-sm uppercase tracking-[0.2em] text-primary font-semibold">
              {t("nav.services")}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("services.title")}
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-xl">
            {t("services.subtitle")}
          </p>
        </motion.div>

        {/* Featured Services (first 2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {services.slice(0, 2).map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative h-full glass rounded-2xl overflow-hidden glow-red">
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <img
                    src={service.image}
                    alt={t(service.titleKey)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-primary/20 text-primary backdrop-blur-sm border border-primary/20">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                    {t(service.titleKey)}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4">
                    {t(service.descKey)}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-primary font-heading text-sm font-semibold group/link"
                  >
                    {t("services.learnMore")}
                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Remaining Services (3 in a row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(2).map((service, i) => (
            <motion.div
              key={i + 2}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i + 2) * 0.1 }}
              className="group"
            >
              <div className="relative h-full glass rounded-2xl overflow-hidden glow-red">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={t(service.titleKey)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-primary/20 text-primary backdrop-blur-sm border border-primary/20">
                    {service.icon}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                    {t(service.titleKey)}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-3">
                    {t(service.descKey)}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-primary font-heading text-sm font-semibold group/link"
                  >
                    {t("services.learnMore")}
                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
