import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useLang } from "@/i18n";

const REVIEWS = [
  { quote: "So delicious. Best Malatang soup in UB.", author: "yangao" },
  { quote: "So nice service.", author: "Odkhuu Odkhuu" },
  { quote: "So cheap and delicious.", author: "tenuun shoovdor" },
];

export default function Reviews() {
  const { t } = useLang();
  return (
    <section data-testid="reviews-section" className="bg-bone px-6 py-24 md:px-12 md:py-36">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9 }}
            >
              <span className="font-serif text-8xl font-light tracking-tight text-void md:text-9xl" data-testid="rating-score">
                5.0
              </span>
              <div className="mt-4 flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-chili text-chili" />
                ))}
              </div>
              <p className="mt-4 text-xs tracking-[0.3em] text-[#666] uppercase">
                {t.reviews.caption}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="space-y-20 md:col-span-7">
          {REVIEWS.map((r, i) => (
            <motion.blockquote
              key={r.author}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.08 }}
              className="border-l-2 border-chili pl-8"
              data-testid={`review-${i}`}
            >
              <p className="font-serif text-3xl font-light leading-snug tracking-tight md:text-5xl">
                “{r.quote}”
              </p>
              <footer className="mt-6 text-xs tracking-[0.25em] text-[#666] uppercase">
                {r.author} — {t.reviews.details[i]}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
