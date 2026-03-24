import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Language = "tr" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navbar
  "nav.services": { tr: "Hizmetler", en: "Services" },
  "nav.gallery": { tr: "Galeri", en: "Gallery" },
  "nav.reviews": { tr: "Yorumlar", en: "Reviews" },
  "nav.contact": { tr: "İletişim", en: "Contact" },
  "nav.location": { tr: "Konum", en: "Location" },
  "nav.bookNow": { tr: "Randevu Al", en: "Book Now" },

  // Hero
  "hero.title": { tr: "Aracınıza Hak Ettiği Değeri Verin", en: "Give Your Car the Care It Deserves" },
  "hero.subtitle": { tr: "Profesyonel araç bakım ve koruma", en: "Professional detailing & protection" },
  "hero.cta": { tr: "Randevu Al", en: "Book Now" },
  "hero.ctaSecondary": { tr: "Hizmetlerimiz", en: "Our Services" },
  "hero.years": { tr: "Yıllık Deneyim", en: "Years Experience" },
  "hero.customers": { tr: "Mutlu Müşteri", en: "Happy Customers" },
  "hero.rating": { tr: "Müşteri Puanı", en: "Customer Rating" },

  // Services
  "services.title": { tr: "Hizmetlerimiz", en: "Our Services" },
  "services.subtitle": { tr: "Profesyonel çözümler ile aracınızı yeniden keşfedin", en: "Rediscover your vehicle with professional solutions" },
  "services.paintCorrection": { tr: "Pasta Cila", en: "Paint Correction" },
  "services.paintCorrectionDesc": { tr: "Aracınızın boyasındaki çizikleri, hologramları ve kusurları profesyonel pasta cila işlemiyle gideriyoruz.", en: "We remove scratches, holograms and imperfections from your car's paint with professional paint correction." },
  "services.ceramicCoating": { tr: "Seramik Kaplama", en: "Ceramic Coating" },
  "services.ceramicCoatingDesc": { tr: "Uzun süreli koruma ve parlak görünüm için profesyonel seramik kaplama uyguluyoruz.", en: "We apply professional ceramic coating for long-lasting protection and glossy appearance." },
  "services.vehicleWrapping": { tr: "Araç Kaplama", en: "Vehicle Wrapping" },
  "services.vehicleWrappingDesc": { tr: "Premium kalite folyo ile aracınızın görünümünü tamamen değiştiriyoruz.", en: "We completely transform your vehicle's appearance with premium quality vinyl wrap." },
  "services.paintlessDent": { tr: "Boyasız Onarım", en: "Paintless Dent Repair" },
  "services.paintlessDentDesc": { tr: "Boyaya zarar vermeden göçük ve ezikleri orijinal haline getiriyoruz.", en: "We restore dents and dings to their original condition without damaging the paint." },
  "services.detailedCleaning": { tr: "Detaylı Temizlik", en: "Detailed Cleaning" },
  "services.detailedCleaningDesc": { tr: "İç ve dış detaylı temizlik ile aracınızı showroom kalitesine getiriyoruz.", en: "We bring your vehicle to showroom quality with interior and exterior detailed cleaning." },
  "services.learnMore": { tr: "Detaylı Bilgi", en: "Learn More" },

  // Before/After
  "beforeAfter.title": { tr: "Dönüşümü Görün", en: "See the Transformation" },
  "beforeAfter.subtitle": { tr: "Profesyonel dokunuşumuzla aracınızdaki farkı keşfedin", en: "Discover the difference with our professional touch" },
  "beforeAfter.before": { tr: "Önce", en: "Before" },
  "beforeAfter.after": { tr: "Sonra", en: "After" },

  // Reviews
  "reviews.title": { tr: "Müşteri Yorumları", en: "Customer Reviews" },
  "reviews.subtitle": { tr: "Müşterilerimizin deneyimlerini dinleyin", en: "Hear from our customers" },
  "reviews.rating": { tr: "Google Puanı", en: "Google Rating" },

  // Location
  "location.title": { tr: "Bizi Ziyaret Edin", en: "Visit Us" },
  "location.subtitle": { tr: "İzmir Çiğli'de hizmetinizdeyiz", en: "Serving you in Çiğli, İzmir" },
  "location.address": { tr: "Ata Sanayi Sitesi, Küçük Çiğli, 8780/27. Sk. No:74, 35000 Çiğli / İzmir", en: "Ata Sanayi Sitesi, Küçük Çiğli, 8780/27. Sk. No:74, 35000 Çiğli / İzmir" },
  "location.getDirections": { tr: "Yol Tarifi Al", en: "Get Directions" },
  "location.workingHours": { tr: "Çalışma Saatleri", en: "Working Hours" },
  "location.weekdays": { tr: "Pazartesi - Cumartesi", en: "Monday - Saturday" },
  "location.hours": { tr: "09:00 - 19:00", en: "09:00 - 19:00" },
  "location.sunday": { tr: "Pazar", en: "Sunday" },
  "location.closed": { tr: "Kapalı", en: "Closed" },

  // Contact / Lead Form
  "contact.title": { tr: "Ücretsiz Teklif Alın", en: "Get a Free Quote" },
  "contact.subtitle": { tr: "Formu doldurun, size en kısa sürede dönelim", en: "Fill out the form, we'll get back to you shortly" },
  "contact.name": { tr: "Ad Soyad", en: "Full Name" },
  "contact.phone": { tr: "Telefon", en: "Phone" },
  "contact.service": { tr: "Hizmet", en: "Service" },
  "contact.message": { tr: "Mesaj", en: "Message" },
  "contact.submit": { tr: "Ücretsiz Teklif Al", en: "Get Free Quote" },
  "contact.selectService": { tr: "Hizmet seçin", en: "Select a service" },
  "contact.namePlaceholder": { tr: "Adınızı ve soyadınızı girin", en: "Enter your full name" },
  "contact.phonePlaceholder": { tr: "05XX XXX XX XX", en: "05XX XXX XX XX" },
  "contact.messagePlaceholder": { tr: "Mesajınızı yazın...", en: "Write your message..." },
  "contact.success": { tr: "Mesajınız başarıyla gönderildi!", en: "Your message has been sent successfully!" },

  // Floating buttons
  "float.whatsapp": { tr: "WhatsApp'tan Yaz", en: "Chat on WhatsApp" },
  "float.call": { tr: "Bizi Arayın", en: "Call Us" },
  "float.directions": { tr: "Yol Tarifi Al", en: "Get Directions" },

  // Footer
  "footer.rights": { tr: "Tüm hakları saklıdır.", en: "All rights reserved." },
  "footer.tagline": { tr: "Profesyonel Araç Bakım ve Koruma", en: "Professional Car Care & Protection" },

  // CTA
  "cta.bookNow": { tr: "Randevu Al", en: "Book Now" },
  "cta.contactUs": { tr: "Hemen İletişime Geç", en: "Contact Us" },
  "cta.title": { tr: "Aracınız En İyisini Hak Ediyor", en: "Your Car Deserves the Best" },
  "cta.subtitle": { tr: "Profesyonel ekibimizle hemen iletişime geçin", en: "Get in touch with our professional team today" },

  // About
  "about.title": { tr: "Hakkımızda", en: "About Us" },
  "about.description": { tr: "6+ yıldır profesyonel araç bakım, koruma ve detaylı temizlik hizmetleri sunuyoruz.", en: "Over 6 years of professional automotive detailing, protection, and restoration services." },

  // Instagram
  "instagram.section": { tr: "Instagram", en: "Instagram" },
  "instagram.title": { tr: "Çalışmalarımızı Keşfedin", en: "Discover Our Work" },
  "instagram.subtitle": { tr: "Instagram'da güncel çalışmalarımızı ve müşteri memnuniyetini takip edin", en: "Follow our latest work and customer satisfaction on Instagram" },
  "instagram.viewMore": { tr: "Instagram'da Daha Fazla Gör", en: "View More on Instagram" },

  // Loading
  "loading.text": { tr: "Yükleniyor...", en: "Loading..." },

  // Theme
  "theme.dark": { tr: "Koyu Mod", en: "Dark Mode" },
  "theme.light": { tr: "Açık Mod", en: "Light Mode" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem("mies-lang");
    if (saved === "tr" || saved === "en") return saved;
    // Detect browser language
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith("tr")) return "tr";
    return "tr"; // Default always Turkish
  });

  useEffect(() => {
    localStorage.setItem("mies-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Suggest EN if browser is not Turkish (only once)
  useEffect(() => {
    const suggested = localStorage.getItem("mies-lang-suggested");
    if (!suggested) {
      const browserLang = navigator.language.toLowerCase();
      if (!browserLang.startsWith("tr")) {
        // Will be handled by a UI component
        localStorage.setItem("mies-lang-suggested", "true");
      }
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
