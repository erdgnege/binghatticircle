import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  { src: `${import.meta.env.BASE_URL}hero1.jpg`, label: "Exterior" },
  { src: `${import.meta.env.BASE_URL}hero2.jpg`, label: "Living Room" },
  { src: `${import.meta.env.BASE_URL}hero3.jpg`, label: "Swimming Pool" },
  { src: `${import.meta.env.BASE_URL}hero4.jpg`, label: "Fitness Center" },
  { src: `${import.meta.env.BASE_URL}hero5.jpg`, label: "Exterior Twilight" },
  { src: `${import.meta.env.BASE_URL}hero6.jpg`, label: "Master Bedroom" },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((p) => (p - 1 + galleryImages.length) % galleryImages.length);
  const next = () => setLightboxIndex((p) => (p + 1) % galleryImages.length);

  return (
    <section id="gallery" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img className="w-full h-full object-cover opacity-10 grayscale" src={`${import.meta.env.BASE_URL}hero1.jpg`} alt="" />
        <div className="absolute inset-0 bg-black/80" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading subtitle="Visual Journey" title="Project Gallery" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6, scale: 1.01 }} onClick={() => openLightbox(i)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group border border-white/5">
                <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <span className="text-xs uppercase tracking-[0.3em] text-white/80">{img.label}</span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-[101] flex items-center justify-center p-6">
              <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/60 hover:text-white cursor-pointer"><X size={28} /></button>
              <button onClick={prev} className="absolute left-6 text-white/60 hover:text-white cursor-pointer"><ChevronLeft size={36} /></button>
              <img src={galleryImages[lightboxIndex].src} alt={galleryImages[lightboxIndex].label}
                className="max-w-full max-h-[80vh] rounded-2xl object-contain" />
              <button onClick={next} className="absolute right-6 text-white/60 hover:text-white cursor-pointer"><ChevronRight size={36} /></button>
              <p className="absolute bottom-8 text-xs uppercase tracking-[0.3em] text-white/60">
                {galleryImages[lightboxIndex].label} — {lightboxIndex + 1} / {galleryImages.length}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
