import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = ["The Project", "Gallery", "Amenities", "Floor Plans"];

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen, scrollToSection }) {
  return (
    <>
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.19, 0.51, 0.23, 0.99] }}
        className="fixed top-0 w-full z-50 bg-[#0a0a0a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div initial={{ rotate: -180, opacity: 0, scale: 0.8 }} animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="w-11 h-11 border border-white/40 rounded-full flex items-center justify-center bg-[#555] overflow-hidden">
              <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
            </motion.div>
            <div className="flex flex-col justify-center">
              <span className="text-sm md:text-base font-bold tracking-[0.2em] uppercase text-white">DP REAL ESTATE</span>
              <span className="text-[9px] tracking-[0.25em] uppercase text-[#C9A96E] mt-0.5">BINGHATTI CIRCLE | JVC</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {navItems.map(item => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())}
                className="text-[11px] uppercase tracking-[0.3em] font-medium text-white/60 hover:text-[#C9A96E] transition-colors cursor-pointer">
                {item}
              </button>
            ))}
            <button onClick={() => scrollToSection("inquiry")}
              className="px-6 py-2.5 bg-[#f4f4f4] text-[#a58648] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-all cursor-pointer">
              REGISTER INTEREST
            </button>
          </div>
          <button className="md:hidden text-white cursor-pointer" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-black border-l border-white/10 p-8 flex flex-col gap-4">
              <button onClick={() => setMobileMenuOpen(false)} className="self-end text-white/60 hover:text-white cursor-pointer">
                <X size={24} />
              </button>
              <div className="mt-8 flex flex-col gap-6">
                {navItems.map(item => (
                  <button key={item}
                    onClick={() => { scrollToSection(item.toLowerCase()); setMobileMenuOpen(false); }}
                    className="text-left text-sm uppercase tracking-[0.3em] font-light text-white/70 hover:text-[#C9A96E] transition-colors cursor-pointer">
                    {item}
                  </button>
                ))}
                <button onClick={() => { scrollToSection("inquiry"); setMobileMenuOpen(false); }}
                  className="mt-4 w-full py-3 bg-[#f4f4f4] text-[#a58648] text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer">
                  REGISTER INTEREST
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
