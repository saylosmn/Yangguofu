import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

const MAPS_URL = "https://maps.app.goo.gl/z47fVzxRwqkzDTq97";
const INTERIOR_IMG =
  "https://images.pexels.com/photos/8863183/pexels-photo-8863183.jpeg?auto=compress&cs=tinysrgb&w=1400";

const FACTS = [
  { icon: MapPin, label: "Address", value: "Peace Avenue, BGD - 2 khoroo, Ulaanbaatar 16050" },
  { icon: Clock, label: "Hours", value: "Open daily · Closes 10 PM" },
  { icon: Phone, label: "Phone", value: "9449 1913", href: "tel:94491913" },
  { icon: Navigation, label: "Plus code", value: "WV7P+XH Ulaanbaatar" },
];

export default function Location() {
  return (
    <section data-testid="location-section" className="bg-void px-6 py-24 text-bone md:px-12 md:py-36">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="mb-4 text-xs tracking-[0.35em] text-chili uppercase"
      >
        Find Us
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="mb-16 max-w-3xl font-serif text-4xl font-light leading-tight tracking-tight md:text-6xl"
      >
        On Peace Avenue, till late.
      </motion.h2>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        <div className="grid grid-cols-1 content-start gap-px border border-white/15 bg-white/15 sm:grid-cols-2 md:col-span-6">
          {FACTS.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="bg-void p-8"
              data-testid={`location-fact-${i}`}
            >
              <f.icon className="mb-4 h-5 w-5 text-chili" />
              <p className="text-xs tracking-[0.3em] text-bone/50 uppercase">{f.label}</p>
              {f.href ? (
                <a href={f.href} className="mt-2 block font-serif text-xl transition-colors duration-300 hover:text-chili" data-testid="location-phone-link">
                  {f.value}
                </a>
              ) : (
                <p className="mt-2 font-serif text-xl">{f.value}</p>
              )}
            </motion.div>
          ))}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35 }}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="directions-button"
            className="flex items-center justify-center gap-3 bg-chili p-8 text-sm font-medium tracking-[0.25em] text-bone uppercase transition-colors duration-300 hover:bg-chiliDark sm:col-span-2"
          >
            <Navigation className="h-4 w-4" /> Get directions
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden md:col-span-6"
        >
          <img
            src={INTERIOR_IMG}
            alt="Chinese restaurant street view at night"
            className="h-full min-h-[320px] w-full object-cover"
          />
        </motion.div>
      </div>

      <footer className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs tracking-widest text-bone/40 uppercase md:flex-row md:items-center">
        <span data-testid="footer-brand">Yangguofu Malatang 杨国福 · Ulaanbaatar</span>
        <span>Dine-in · Takeaway · ₮20,000–30,000 per person</span>
      </footer>
    </section>
  );
}
