import { motion } from "framer-motion";

const CHAPTERS = [
  {
    numeral: "I",
    title: "The Pick",
    body: "Walk the counter and build your own bowl — fresh vegetables, noodles, tofu, mushrooms, meatballs and sliced meats. Every bowl is yours alone; no two are ever the same.",
    img: "https://images.pexels.com/photos/5491285/pexels-photo-5491285.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Fresh vegetables and ingredients",
  },
  {
    numeral: "II",
    title: "The Broth",
    body: "Slow-simmered, fragrant and unapologetically numbing-spicy — or mild, if you prefer. Your picks go straight into the pot and come out as the soup reviewers call the best in UB.",
    img: "https://images.unsplash.com/photo-1554196967-97a8602084d9?crop=entropy&cs=srgb&fm=jpg&w=1200",
    alt: "A bowl of malatang",
  },
  {
    numeral: "III",
    title: "The Scale",
    body: "Your bowl is weighed, you pay by weight, and it arrives at your table steaming. A full, generous meal lands at ₮20,000–30,000 per person — cheap and delicious, exactly as our guests say.",
    img: null,
    alt: null,
  },
];

export default function Manifesto() {
  return (
    <section data-testid="manifesto-section" className="bg-bone px-6 py-24 md:px-12 md:py-36">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="mb-4 text-xs tracking-[0.35em] text-chili uppercase"
      >
        The Malatang Ritual
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="mb-24 max-w-3xl font-serif text-4xl font-light leading-tight tracking-tight md:text-6xl"
      >
        Three movements. One perfect bowl.
      </motion.h2>

      <div className="space-y-32">
        {CHAPTERS.map((c, i) => (
          <div key={c.numeral} className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="md:sticky md:top-32">
                <motion.span
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9 }}
                  className="block font-serif text-7xl font-light text-chili md:text-9xl"
                  data-testid={`chapter-numeral-${i + 1}`}
                >
                  {c.numeral}
                </motion.span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="md:col-span-8"
            >
              <h3 className="font-serif text-3xl font-semibold tracking-tight md:text-5xl">
                {c.title}
              </h3>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#444] md:text-base">
                {c.body}
              </p>
              {c.img && (
                <div className="mt-10 overflow-hidden">
                  <motion.img
                    initial={{ scale: 1.15 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    src={c.img}
                    alt={c.alt}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}
              {!c.img && (
                <div className="mt-10 border border-black/15 p-8 md:p-12">
                  <span className="font-serif text-4xl font-light tracking-tight md:text-6xl" data-testid="price-emphasis">
                    ₮20,000–30,000
                  </span>
                  <span className="mt-2 block text-xs tracking-[0.3em] text-[#666] uppercase">
                    per person · reported by guests
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
