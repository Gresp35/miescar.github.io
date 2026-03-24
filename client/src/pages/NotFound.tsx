import { AlertCircle, Home } from "lucide-react";
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const [, setLocation] = useLocation();
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center px-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
          <AlertCircle size={32} />
        </div>
        <h1 className="font-display text-6xl font-bold text-foreground mb-4">404</h1>
        <p className="font-heading text-lg text-muted-foreground mb-8">
          {lang === "tr" ? "Aradığınız sayfa bulunamadı." : "The page you're looking for was not found."}
        </p>
        <button
          onClick={() => setLocation("/")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-heading text-sm font-semibold glow-red transition-all hover:scale-105"
        >
          <Home size={16} />
          {lang === "tr" ? "Ana Sayfaya Dön" : "Back to Home"}
        </button>
      </div>
    </div>
  );
}
