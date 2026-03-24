/*
 * MiES CAR – About Section
 * Design: Showroom Midnight – value proposition with stats
 * Asymmetric layout with accent line
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Shield, Award, Clock, Users } from "lucide-react";

const features = [
  { icon: <Shield size={22} />, titleTr: "Profesyonel Ekip", titleEn: "Professional Team", descTr: "Uzman kadromuzla en iyi hizmeti sunuyoruz", descEn: "We provide the best service with our expert team" },
  { icon: <Award size={22} />, titleTr: "Premium Kalite", titleEn: "Premium Quality", descTr: "En kaliteli ürün ve malzemeleri kullanıyoruz", descEn: "We use the highest quality products and materials" },
  { icon: <Clock size={22} />, titleTr: "Zamanında Teslimat", titleEn: "On-Time Delivery", descTr: "İşlerinizi söz verdiğimiz sürede tamamlıyoruz", descEn: "We complete your work within the promised time" },
  { icon: <Users size={22} />, titleTr: "Müşteri Memnuniyeti", titleEn: "Customer Satisfaction", descTr: "2000+ mutlu müşteri ile güvenilir hizmet", descEn: "Trusted service with 2000+ happy customers" },
];

export default function About() {
  const { lang, t } = useLanguage();

  return (
    <section className="section-spacing relative overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-primary" />
              <span className="font-heading text-sm uppercase tracking-[0.2em] text-primary font-semibold">
                {t("about.title")}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              {lang === "tr"
                ? "İzmir'in Güvenilir Araç Bakım Merkezi"
                : "İzmir's Trusted Car Care Center"}
            </h2>
            <p className="font-sans text-base text-muted-foreground leading-relaxed mb-8">
              {t("about.description")}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-primary text-primary-foreground rounded-full font-heading text-sm font-semibold glow-red transition-all duration-300 hover:scale-105"
            >
              {t("cta.contactUs")}
            </a>
          </motion.div>

          {/* Right: Feature grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feat, i) => (
              <div
                key={i}
                className="glass rounded-xl p-5 group hover:border-primary/20 transition-all duration-300"
              >
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary w-fit mb-3">
                  {feat.icon}
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground mb-1">
                  {lang === "tr" ? feat.titleTr : feat.titleEn}
                </h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                  {lang === "tr" ? feat.descTr : feat.descEn}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
