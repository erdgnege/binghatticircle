

export default function Footer({ scrollToSection }) {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-16">
          {/* Brand */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 border border-white/40 rounded-full flex items-center justify-center bg-[#555] overflow-hidden">
                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-sm md:text-base font-bold tracking-[0.2em] uppercase text-white">DP REAL ESTATE</span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#C9A96E] mt-0.5">BINGHATTI CIRCLE | JVC</span>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
              The tallest residential tower in Jumeirah Village Circle,
              setting a new standard for luxury living in Dubai.
            </p>

            <div className="flex gap-2">
              {["IG", "FB", "YT"].map(social => (
                <a key={social} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center text-xs text-gray-400 hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#C9A96E] mb-6 font-bold">QUICK LINKS</h4>
            <div className="flex flex-col gap-4">
              {["The Project", "Gallery", "Amenities", "Floor Plans"].map(item => (
                <button key={item} onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#C9A96E] mb-6 font-bold">CONTACT US</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <span className="hover:text-white transition-colors cursor-pointer">+34 625 76 60 08</span>
              <a href="mailto:info@dprealestate.org" className="hover:text-white transition-colors">info@dprealestate.org</a>
              <a href="https://www.dprealestate.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.dprealestate.org</a>
              <a href="https://www.dprealestate.net" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.dprealestate.net</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-gray-500 font-light">
            © 2026 DP Real Estate. All rights reserved.
          </p>
          <p className="text-[11px] text-gray-500 font-light">
            Designed for Excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
