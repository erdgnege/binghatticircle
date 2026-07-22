import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { Clock, MapPin } from "lucide-react";

const distances = [
  { place: "Dubai Creek", time: "5 min" },
  { place: "Burj Khalifa", time: "10 min" },
  { place: "Dubai Mall", time: "12 min" },
  { place: "Dubai International Airport", time: "8 min" },
  { place: "Business Bay", time: "7 min" },
  { place: "Dubai Healthcare City", time: "3 min" },
];

export default function Location() {
  return (
    <section id="location" className="py-32 px-6 max-w-7xl mx-auto">
      <SectionHeading subtitle="Prime Destination" title="Al Jaddaf, Dubai" />
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <FadeIn direction="right">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <MapPin size={20} className="text-[#C9A96E]" />
              <p className="text-white/80 font-light">Al Jaddaf, Dubai, UAE</p>
            </div>
            <p className="text-gray-400 font-light leading-relaxed mb-8">Strategically located in Al Jaddaf, Binghatti Starlight offers unparalleled connectivity to Dubai's key landmarks, business hubs, and lifestyle destinations. Residents enjoy easy access to major roads and public transit.</p>
            <div className="grid grid-cols-2 gap-4">
              {distances.map((d, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <Clock size={14} className="text-[#C9A96E]/60 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/80">{d.place}</p>
                    <p className="text-[10px] uppercase tracking-wider text-[#C9A96E]/50">{d.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.8)]">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyCpbKSsnazxxQDJTIL4JaDJ1OzuN76-Nck&q=Binghatti+Starlight+Al+Jaddaf&zoom=14"
              width="100%" height="450" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Binghatti Starlight Location"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
