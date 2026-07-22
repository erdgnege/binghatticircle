import { useState, useEffect } from "react";
import { useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Gallery from "./components/Gallery";
import Units from "./components/Units";
import Amenities from "./components/Amenities";
import Location from "./components/Location";
import InquiryForm from "./components/InquiryForm";
import Footer from "./components/Footer";
import ContactButtons from "./components/ContactButtons";
import Notification from "./components/Notification";
import "./App.css";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0.85]);
  const heroScale = useTransform(scrollYProgress, [0, 0.05], [1, 1.05]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#C9A96E] selection:text-white">
      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <Notification
            type={notification.type}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
      />

      {/* Hero Section */}
      <Hero heroScale={heroScale} heroOpacity={heroOpacity} scrollToSection={scrollToSection} />

      {/* Overview Section */}
      <Overview />

      {/* Gallery Section */}
      <Gallery />

      {/* Unit Types Section */}
      <Units scrollToSection={scrollToSection} />

      {/* Amenities Section */}
      <Amenities />

      {/* Location Section */}
      <Location />

      {/* Inquiry Form Section */}
      <InquiryForm setNotification={setNotification} />

      {/* Footer */}
      <Footer scrollToSection={scrollToSection} />

      {/* Floating Contact Buttons */}
      <ContactButtons />
    </div>
  );
}
