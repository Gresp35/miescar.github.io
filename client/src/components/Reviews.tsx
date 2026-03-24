/*
 * MiES CAR – Reviews Section
 * Design: Showroom Midnight – glass cards with star ratings
 * Horizontal scroll carousel on mobile, grid on desktop
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface Review {
  name: string;
  text: { tr: string; en: string };
  rating: number;
  date: string;
}

const reviews: Review[] = [
  {
    name: "Ahmet Y.",
    text: {
      tr: "Aracımla çok ilgilenmişler, tavsiye ederim. Seramik kaplama sonrası araç showroom gibi oldu.",
      en: "They took great care of my car, highly recommended. After ceramic coating, the car looks like it just left the showroom.",
    },
    rating: 5,
    date: "2024",
  },
  {
    name: "Mehmet K.",
    text: {
      tr: "Pasta cila işlemi mükemmeldi. Çizikler tamamen kayboldu, araç yeni gibi parlıyor.",
      en: "The paint correction was perfect. Scratches completely disappeared, the car shines like new.",
    },
    rating: 5,
    date: "2024",
  },
  {
    name: "Elif S.",
    text: {
      tr: "Detaylı temizlik hizmeti aldım, iç dış tertemiz oldu. Çok profesyonel bir ekip.",
      en: "I got the detailed cleaning service, inside and out spotless. Very professional team.",
    },
    rating: 5,
    date: "2024",
  },
  {
    name: "Burak T.",
    text: {
      tr: "Araç kaplama işini çok güzel yapmışlar. Renk değişimi harika görünüyor.",
      en: "They did an excellent job with the vehicle wrap. The color change looks amazing.",
    },
    rating: 5,
    date: "2023",
  },
  {
    name: "Zeynep A.",
    text: {
      tr: "Boyasız göçük onarımı yaptırdım, iz bile kalmadı. Kesinlikle tavsiye ederim.",
      en: "Had paintless dent repair done, not even a trace left. Absolutely recommend.",
    },
    rating: 5,
    date: "2024",
  },
  {
    name: "Can D.",
    text: {
      tr: "İkinci kez geldim, her seferinde aynı kalitede hizmet alıyorum. Teşekkürler MiES CAR!",
      en: "Came for the second time, getting the same quality service every time. Thanks MiES CAR!",
    },
    rating: 5,
    date: "2024",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground/30"}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const { lang, t } = useLanguage();

  return (
    <section id="reviews" className="section-spacing relative overflow-hidden">
      {/* Subtle background */}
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
              {t("nav.reviews")}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
                {t("reviews.title")}
              </h2>
              <p className="font-sans text-lg text-muted-foreground max-w-xl">
                {t("reviews.subtitle")}
              </p>
            </div>
            {/* Rating badge */}
            <div className="flex items-center gap-4 glass rounded-2xl px-6 py-4">
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-foreground">5.0</div>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="font-sans text-sm text-muted-foreground">
                {t("reviews.rating")}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl p-6 relative group hover:border-primary/20 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote size={24} className="text-primary/20 mb-4" />

              {/* Review text */}
              <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6">
                "{review.text[lang]}"
              </p>

              {/* Reviewer info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-semibold text-sm">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-heading text-sm font-semibold text-foreground">
                      {review.name}
                    </div>
                    <div className="font-sans text-xs text-muted-foreground">{review.date}</div>
                  </div>
                </div>
                <StarRating rating={review.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
