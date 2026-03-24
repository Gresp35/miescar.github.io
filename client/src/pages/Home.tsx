/*
 * MiES CAR – Home Page
 * Design: Showroom Midnight – full page with all sections
 * Loading → Navbar → Hero → About → Services → Before/After → Reviews → CTA → Location → Contact → Footer
 */
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import BeforeAfter from "@/components/BeforeAfter";
import Reviews from "@/components/Reviews";
import CTABanner from "@/components/CTABanner";
import InstagramFeed from "@/components/InstagramFeed";
import Location from "@/components/Location";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <div className={loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"}>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <BeforeAfter />
        <Reviews />
        <CTABanner />
        <InstagramFeed />
        <Location />
        <ContactForm />
        <Footer />
        <FloatingButtons />
      </div>
    </>
  );
}
