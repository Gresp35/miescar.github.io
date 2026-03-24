/*
 * MiES CAR – Before/After Section
 * Design: Showroom Midnight – interactive drag-to-reveal slider
 * Dramatic wipe effect showing transformation
 */
import { useState, useRef, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { GripVertical } from "lucide-react";

const PAINT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/paint-correction-ej8jda6cReUeEhEFbdoEJ7.webp";
const CERAMIC_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663468710572/9m59KHd8Jus5wfsysuR6cS/ceramic-coating-3sBPAyoXLKir8wetkUqSFs.webp";

function ComparisonSlider({ image, label }: { image: string; label: string }) {
  const { t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = () => { isDragging.current = false; };
  const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-col-resize select-none border border-border/50 group"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseMove={handleMouseMove}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      onTouchMove={handleTouchMove}
    >
      {/* After image (full - right side) */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt="After"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Before image (clipped - left side) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={image}
          alt="Before"
          className="w-full h-full object-cover brightness-[0.4] contrast-75 saturate-[0.3]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 to-transparent mix-blend-overlay" />
      </div>

      {/* Slider line */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-primary z-10"
        style={{
          left: `${sliderPos}%`,
          transform: "translateX(-50%)",
          boxShadow: "0 0 15px oklch(0.45 0.2 25 / 50%)",
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 transition-transform group-hover:scale-110">
          <GripVertical size={18} className="text-primary-foreground" />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full glass text-xs font-heading font-semibold text-foreground z-10">
        {t("beforeAfter.before")}
      </div>
      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full glass text-xs font-heading font-semibold text-foreground z-10">
        {t("beforeAfter.after")}
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full glass text-xs font-heading font-semibold text-foreground z-10">
        {label}
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const { t, lang } = useLanguage();

  return (
    <section id="gallery" className="section-spacing relative overflow-hidden">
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
              {t("nav.gallery")}
            </span>
            <div className="w-10 h-[2px] bg-primary" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("beforeAfter.title")}
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-xl mx-auto">
            {t("beforeAfter.subtitle")}
          </p>
        </motion.div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
          >
            <ComparisonSlider
              image={PAINT_IMG}
              label={lang === "tr" ? "Pasta Cila" : "Paint Correction"}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <ComparisonSlider
              image={CERAMIC_IMG}
              label={lang === "tr" ? "Seramik Kaplama" : "Ceramic Coating"}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
