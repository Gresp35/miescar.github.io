/*
 * MiES CAR – Contact / Lead Form Section
 * Design: Showroom Midnight – glass morphism form with red accents
 * Form sends to WhatsApp, service selection, success state
 */
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Send, CheckCircle, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { toast } from "sonner";

const serviceKeys = [
  "services.paintCorrection",
  "services.ceramicCoating",
  "services.vehicleWrapping",
  "services.paintlessDent",
  "services.detailedCleaning",
];

export default function ContactForm() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Merhaba, MiES CAR web sitesinden yazıyorum.%0A%0AAd: ${formData.name}%0ATelefon: ${formData.phone}%0AHizmet: ${formData.service}%0AMesaj: ${formData.message}`;
    window.open(`https://wa.me/905447961000?text=${text}`, "_blank");
    setSubmitted(true);
    toast.success(t("contact.success"));
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", service: "", message: "" });
    }, 5000);
  };

  const inputClasses = "w-full px-4 py-3.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 font-sans text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none";

  return (
    <section id="contact" className="section-spacing relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-primary" />
              <span className="font-heading text-sm uppercase tracking-[0.2em] text-primary font-semibold">
                {t("nav.contact")}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              {t("contact.title")}
            </h2>
            <p className="font-sans text-lg text-muted-foreground mb-10 leading-relaxed">
              {t("contact.subtitle")}
            </p>

            {/* Quick contact options */}
            <div className="space-y-4">
              <a
                href="https://wa.me/905447961000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass rounded-xl hover:border-green-500/30 transition-all group"
              >
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <div className="font-heading text-sm font-semibold text-foreground">
                    {t("float.whatsapp")}
                  </div>
                  <div className="font-sans text-xs text-muted-foreground">0544 796 10 00</div>
                </div>
              </a>
              <a
                href="tel:+905447961000"
                className="flex items-center gap-4 p-4 glass rounded-xl hover:border-primary/30 transition-all group"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Phone size={22} />
                </div>
                <div>
                  <div className="font-heading text-sm font-semibold text-foreground">
                    {t("float.call")}
                  </div>
                  <div className="font-sans text-xs text-muted-foreground">0544 796 10 00</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    {t("contact.success")}
                  </h3>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block font-heading text-sm font-medium text-foreground mb-2">
                      {t("contact.name")}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t("contact.namePlaceholder")}
                      className={inputClasses}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block font-heading text-sm font-medium text-foreground mb-2">
                      {t("contact.phone")}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t("contact.phonePlaceholder")}
                      className={inputClasses}
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block font-heading text-sm font-medium text-foreground mb-2">
                      {t("contact.service")}
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`${inputClasses} appearance-none pr-10`}
                      >
                        <option value="" disabled>{t("contact.selectService")}</option>
                        {serviceKeys.map((key) => (
                          <option key={key} value={t(key)}>{t(key)}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-heading text-sm font-medium text-foreground mb-2">
                      {t("contact.message")}
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t("contact.messagePlaceholder")}
                      className={`${inputClasses} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-xl font-heading text-sm font-semibold glow-red transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Send size={16} />
                    {t("contact.submit")}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
