/*
 * MiES CAR – Navbar
 * Design: Showroom Midnight – sticky glass morphism navbar
 * Dark bg with glass effect, red accent on active/hover
 */
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { key: "nav.services", href: "#services" },
  { key: "nav.gallery", href: "#instagram" },
  { key: "nav.reviews", href: "#reviews" },
  { key: "nav.location", href: "#location" },
  { key: "nav.contact", href: "#contact" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group shrink-0">
          <span className="font-display text-xl md:text-2xl font-bold tracking-tight">
            <span className="text-white">Mi</span><span className="text-primary">ES</span>
          </span>
          <span className="hidden sm:block font-heading text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/60">
            Car
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="font-heading text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 relative group"
            >
              {t(link.key)}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-heading font-semibold border border-white/15 hover:border-primary/50 transition-all duration-300 text-white/70 hover:text-white"
          >
            <span className={lang === "tr" ? "text-primary" : ""}>TR</span>
            <span className="text-white/30">/</span>
            <span className={lang === "en" ? "text-primary" : ""}>EN</span>
          </button>

          {/* Theme Toggle */}
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-white/15 hover:border-primary/50 transition-all duration-300 text-white/70 hover:text-white"
              aria-label={theme === "dark" ? t("theme.light") : t("theme.dark")}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}

          {/* CTA Button - Desktop */}
          <a
            href="tel:+905447961000"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full font-heading text-sm font-semibold glow-red transition-transform duration-300 hover:scale-105"
          >
            <Phone size={14} />
            {t("nav.bookNow")}
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden"
            style={{ background: "oklch(0.08 0.005 250 / 95%)", backdropFilter: "blur(20px)" }}
          >
            <div className="container py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-heading text-base font-medium text-white/70 hover:text-white transition-colors py-2 border-b border-white/10"
                >
                  {t(link.key)}
                </a>
              ))}
              <a
                href="tel:+905447961000"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-full font-heading text-sm font-semibold mt-2"
              >
                <Phone size={14} />
                {t("nav.bookNow")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
