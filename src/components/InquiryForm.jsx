import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function InquiryForm({ setNotification }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    if (data.name && data.email && data.phone) {
      const subject = encodeURIComponent("New Inquiry from Binghatti Starlight");
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nUnit Type: ${data.unit}\nMessage: ${data.message}`
      );
      window.location.href = `mailto:info@dprealestate.org?subject=${subject}&body=${body}`;
      
      setNotification({ type: "success", message: "Opening your email client..." });
      e.target.reset();
    } else {
      setNotification({ type: "error", message: "Please fill in all required fields." });
    }
    setIsSubmitting(false);
  };

  return (
    <section id="inquiry" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img className="w-full h-full object-cover opacity-15 grayscale" src={`${import.meta.env.BASE_URL}hero6.jpg`} alt="" />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="max-w-4xl mx-auto bg-white/5 border border-[#C9A96E]/10 rounded-[40px] p-8 md:p-16 relative z-10 overflow-hidden shadow-[0_0_100px_rgba(201,169,110,0.03)] backdrop-blur-sm">
        <SectionHeading subtitle="Register Your Interest" title="Get in Touch" light />
        <form className="grid md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/40 ml-1">Full Name *</label>
            <input name="name" type="text" required placeholder="Your full name"
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/20 outline-none focus:border-[#C9A96E]/40 transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/40 ml-1">Email Address *</label>
            <input name="email" type="email" required placeholder="your@email.com"
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/20 outline-none focus:border-[#C9A96E]/40 transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/40 ml-1">Phone Number *</label>
            <input name="phone" type="tel" required placeholder="+971 XX XXX XXXX"
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/20 outline-none focus:border-[#C9A96E]/40 transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/40 ml-1">Unit Type</label>
            <select name="unit" className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-[#C9A96E]/40 transition-colors appearance-none cursor-pointer">
              <option value="" className="bg-black">Select Unit Type</option>
              <option value="studio" className="bg-black">Studio</option>
              <option value="1br" className="bg-black">1 Bedroom</option>
              <option value="2br" className="bg-black">2 Bedroom</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]/40 ml-1">Message</label>
            <textarea name="message" rows="4" placeholder="Tell us about your requirements..."
              className="bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white placeholder-white/20 outline-none focus:border-[#C9A96E]/40 transition-colors resize-none" />
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            type="submit" disabled={isSubmitting}
            className="md:col-span-2 mt-4 py-5 bg-[#C9A96E] text-white text-xs uppercase tracking-[0.4em] font-bold rounded-full hover:bg-[#b8964f] transition-all shadow-[0_0_30px_rgba(201,169,110,0.15)] disabled:opacity-50 cursor-pointer">
            {isSubmitting ? "Processing..." : "Submit Interest"}
          </motion.button>
        </form>
      </div>
    </section>
  );
}
