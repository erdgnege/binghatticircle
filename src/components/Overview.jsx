import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

export default function Overview() {
  return (
    <section id="overview" className="py-32 px-6 max-w-7xl mx-auto space-y-16">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <FadeIn direction="right">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden group shadow-[0_0_60px_rgba(0,0,0,0.9)] border border-[#C9A96E]/15 bg-gradient-to-br from-[#C9A96E]/5 to-black">
            <div className="absolute inset-0 bg-[#C9A96E]/5 group-hover:bg-transparent transition-colors duration-700" />
            <motion.img initial={{ scale: 1.05 }} whileHover={{ scale: 1.12 }}
              transition={{ duration: 1.2, ease: [0.19, 0.51, 0.23, 0.99] }}
              src={`${import.meta.env.BASE_URL}hero5.jpg`} alt="Binghatti Starlight Exterior" className="w-full h-full object-cover" />
          </div>
        </FadeIn>
        <div>
          <FadeIn delay={0.2}>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#C9A96E] mb-6 font-medium">Celestial Architecture</p>
            <h2 className="text-4xl md:text-6xl font-extralight mb-8 leading-tight">
              Waterfront <br /><span className="text-[#C9A96E]/40 italic">Luxury Living.</span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
              <p>The concept behind Binghatti Starlight is to create a luxurious waterfront living experience where residents can enjoy breathtaking views of Dubai Creek and the iconic Burj Khalifa while experiencing the tranquil embrace of waterside living.</p>
              <p>Each residence features expansive windows that frame stunning city views, transforming every apartment into a private observatory. The celestial-inspired architecture creates a harmonious blend of modern design and timeless elegance.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { label: "Starting From", value: "AED 850K" },
                { label: "Location", value: "Al Jaddaf" },
                { label: "Status", value: "Available" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                  <p className="text-2xl md:text-3xl font-extralight text-white">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/60 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
