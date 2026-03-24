/*
 * MiES CAR – Floating Action Buttons
 * Design: Showroom Midnight – fixed position FABs
 * WhatsApp, Call, Directions with tooltip labels
 */
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Navigation, X, Plus } from "lucide-react";

interface FABItem {
  icon: React.ReactNode;
  labelKey: string;
  href: string;
  color: string;
  bgColor: string;
}

const fabItems: FABItem[] = [
  {
    icon: <MessageCircle size={20} />,
    labelKey: "float.whatsapp",
    href: "https://wa.me/905447961000",
    color: "text-white",
    bgColor: "bg-green-600 hover:bg-green-500",
  },
  {
    icon: <Phone size={20} />,
    labelKey: "float.call",
    href: "tel:+905447961000",
    color: "text-white",
    bgColor: "bg-primary hover:bg-primary/90",
  },
  {
    icon: <Navigation size={20} />,
    labelKey: "float.directions",
    href: "https://maps.app.goo.gl/PyQFdnxVocR2qz1aA",
    color: "text-white",
    bgColor: "bg-blue-600 hover:bg-blue-500",
  },
];

export default function FloatingButtons() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-3">
      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 glow-red"
        whileTap={{ scale: 0.9 }}
        aria-label="Contact options"
      >
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {open ? <X size={24} /> : <Plus size={24} />}
        </motion.div>
      </motion.button>

      {/* FAB Items */}
      <AnimatePresence>
        {open && fabItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.2, delay: i * 0.05 }}
            className="flex items-center gap-3"
          >
            {/* Label */}
            <span className="px-3 py-1.5 rounded-lg glass font-heading text-xs font-semibold text-foreground whitespace-nowrap shadow-lg">
              {t(item.labelKey)}
            </span>
            {/* Button */}
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`w-12 h-12 rounded-full ${item.bgColor} ${item.color} flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110`}
            >
              {item.icon}
            </a>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
