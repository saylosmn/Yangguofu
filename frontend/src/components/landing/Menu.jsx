import { motion } from "framer-motion";
import { Flame, Clock, ShoppingBag, Star } from "lucide-react";

const STATS = [
  { icon: Star, label: "5.0 rated", sub: "14 Google reviews" },
  { icon: Clock, label: "Open daily", sub: "until 10 PM" },
  { icon: ShoppingBag, label: "Takeaway", sub: "ready to go" },
  { icon: Flame, label: "Your spice", sub: "mild to numbing" },
];

const CATEGORIES = [
  { name: "Broths", items: "Signature spicy · mild · ask in store for today's pots" },
  { name: "Noodles", items: "Glass noodles · instant noodles · rice noodles" },
  { name: "From the counter", items: "Seasonal vegetables · tofu · mushrooms · lotus root" },
  { name: "Proteins", items: "Sliced meats · meatballs · fish tofu · sausages" },
];

export default function Menu() {
  return (
    <section data-testid="menu-section" className="bg-void px-6 py-24 text-bone md:px-12 md:py-36">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="mb-4 text-xs tracking-[0.35em] text-chili uppercase"
      >
        Menu & Prices
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="mb-16 max-w-3xl font-serif text-4xl font-light leading-tight tracking-tight md:text-6xl"
      >
        Build your bowl. Pay by weight.
      </motion.h2>

      <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 md:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="bg-void p-8"
            data-testid={`stat-${i}`}
          >
            <s.icon className="mb-4 h-5 w-5 text-chili" />
            <p className="font-serif text-2xl">{s.label}</p>
            <p className="mt-1 text-xs tracking-widest text-bone/50 uppercase">{s.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.06 }}
            className="group flex flex-col justify-between gap-2 py-8 transition-colors duration-300 hover:bg-white/5 md:flex-row md:items-baseline md:px-6"
            data-testid={`menu-category-${i}`}
          >
            <span className="font-serif text-2xl tracking-tight transition-colors duration-300 group-hover:text-chili md:text-3xl">
              {c.name}
            </span>
            <span className="text-sm text-bone/60">{c.items}</span>
          </motion.div>
        ))}
      </div>

      <p className="mt-10 max-w-2xl text-sm leading-relaxed text-bone/50">
        Everything is priced by weight — a full meal typically lands between
        ₮20,000–30,000 per person. Call{" "}
        <a href="tel:94491913" className="text-chili underline-offset-4 hover:underline" data-testid="menu-call-link">
          9449 1913
        </a>{" "}
        for today's selection.
      </p>
    </section>
  );
}
