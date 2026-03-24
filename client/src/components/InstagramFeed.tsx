/*
 * MiES CAR – Instagram Feed Section
 * Design: Showroom Midnight – Instagram reels grid
 * Displays Instagram reels using official Instagram embeds
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { useEffect } from "react";

// Instagram kullanıcı adı
const INSTAGRAM_USERNAME = "mies_car";

// Instagram reel URL'leri
const INSTAGRAM_REELS = [
  "https://www.instagram.com/reel/DVXqGhTiCXe/",
  "https://www.instagram.com/reel/DUWL1U_iB4l/",
  "https://www.instagram.com/reel/DPvwBDhCClT/",
  "https://www.instagram.com/reel/DVJwEvvCJ7B/",
  "https://www.instagram.com/reel/DUTvIwNCMGr/",
  "https://www.instagram.com/reel/DVBp5MCiEE0/",
];

export default function InstagramFeed() {
  const { t } = useLanguage();

  useEffect(() => {
    // Instagram embed script'ini yükle
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    // Script yüklendikten sonra Instagram widget'larını işle
    const timer = setTimeout(() => {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="instagram" className="section-spacing relative overflow-hidden">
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
              {t("instagram.section")}
            </span>
            <div className="w-10 h-[2px] bg-primary" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("instagram.title")}
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-xl mx-auto mb-6">
            {t("instagram.subtitle")}
          </p>
          <a
            href={`https://www.instagram.com/${INSTAGRAM_USERNAME}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-full font-heading text-sm font-semibold transition-transform hover:scale-105"
          >
            <Instagram size={18} />
            @{INSTAGRAM_USERNAME}
          </a>
        </motion.div>

        {/* Instagram Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {INSTAGRAM_REELS.map((url, index) => (
            <motion.div
              key={url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="instagram-embed-container"
            >
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={url}
                data-instgrm-version="14"
                style={{
                  background: 'transparent',
                  border: 0,
                  borderRadius: '16px',
                  margin: '0 auto',
                  maxWidth: '540px',
                  minWidth: '100%',
                  padding: 0,
                  width: 'calc(100% - 2px)',
                }}
              >
                <a 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Instagram'da Gör
                </a>
              </blockquote>
            </motion.div>
          ))}
        </div>

        {/* View More on Instagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href={`https://www.instagram.com/${INSTAGRAM_USERNAME}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-heading text-sm font-semibold text-foreground hover:border-primary/50 transition-all hover:scale-105"
          >
            <Instagram size={18} />
            {t("instagram.viewMore")}
          </a>
        </motion.div>
      </div>

      {/* Custom Styling for Instagram Embeds */}
      <style>{`
        .instagram-embed-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }

        /* Instagram embed styling */
        .instagram-media {
          box-shadow: 0 0 1px 0 rgba(0,0,0,0.5),
                      0 1px 10px 0 rgba(0,0,0,0.15) !important;
          border-radius: 16px !important;
          overflow: hidden;
        }

        .instagram-media iframe {
          border-radius: 16px !important;
        }

        /* Responsive adjustments */
        @media (max-width: 640px) {
          .instagram-media {
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

// Instagram embed script için type declaration
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}
