import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { Waves, Dumbbell, TreePine, Shield, Car, Sun } from "lucide-react";

const amenities = [
  { icon: Waves, name: "Swimming Pool" },
  { icon: Dumbbell, name: "Fitness Center" },
  { icon: TreePine, name: "Landscaped Gardens" },
  { icon: Shield, name: "24/7 Security" },
  { icon: Car, name: "Covered Parking" },
  { icon: Sun, name: "Outdoor Terraces" },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-32 px-6 max-w-5xl mx-auto">
      <SectionHeading subtitle="World-Class Facilities" title="Amenities" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        {amenities.map((a, i) => (
          <FadeIn key={a.name} delay={i * 0.05}>
            <motion.div whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#C9A96E]/20 transition-colors group">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#C9A96E]/30 transition-colors">
                <a.icon size={24} className="text-white/40 group-hover:text-[#C9A96E] transition-colors" />
              </div>
              <span className="text-xs uppercase tracking-[0.25em] text-white/60 group-hover:text-white/80 transition-colors">{a.name}</span>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
