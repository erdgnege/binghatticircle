import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { Home, BedDouble, Building2 } from "lucide-react";

const unitTypes = [
  { icon: Home, name: "Studio", area: "From 390 sq.ft", price: "From AED 850,000", desc: "Efficient and elegant studio residences perfect for singles and young professionals." },
  { icon: BedDouble, name: "1 Bedroom", area: "From 750 sq.ft", price: "From AED 1,200,000", desc: "Spacious one-bedroom apartments with premium finishes and panoramic views." },
  { icon: Building2, name: "2 Bedroom", area: "From 1,100 sq.ft", price: "From AED 1,800,000", desc: "Expansive two-bedroom residences ideal for families seeking luxury." },
];

export default function Units({ scrollToSection }) {
  return (
    <section id="units" className="py-32 px-6 max-w-7xl mx-auto">
      <SectionHeading subtitle="Residence Types" title="Choose Your Home" />
      <div className="grid md:grid-cols-3 gap-8">
        {unitTypes.map((unit, i) => (
          <FadeIn key={unit.name} delay={i * 0.1}>
            <motion.div whileHover={{ y: -6 }}
              className="relative rounded-[40px] overflow-hidden border border-white/5 bg-white/[0.03] p-8 md:p-10 text-center group hover:border-[#C9A96E]/20 transition-colors">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-[#C9A96E]/20 flex items-center justify-center bg-[#C9A96E]/5 group-hover:bg-[#C9A96E]/10 transition-colors">
                <unit.icon size={28} className="text-[#C9A96E]/70 group-hover:text-[#C9A96E] transition-colors" />
              </div>
              <h3 className="text-2xl font-extralight mb-2">{unit.name}</h3>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/60 mb-4">{unit.area}</p>
              <div className="w-12 h-px bg-[#C9A96E]/20 mx-auto mb-4 group-hover:w-20 transition-all duration-500" />
              <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">{unit.desc}</p>
              <p className="text-lg font-light text-white mb-6">{unit.price}</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection("inquiry")}
                className="w-full py-3 border border-[#C9A96E]/30 text-[#C9A96E] text-xs uppercase tracking-[0.35em] rounded-full hover:bg-[#C9A96E] hover:text-white transition-all cursor-pointer">
                Register Interest
              </motion.button>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
