import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Star, ArrowDown } from "lucide-react";
import { scrollToId } from "@/App";

const HERO_IMG =
  "https://images.pexels.com/photos/10672908/pexels-photo-10672908.jpeg?auto=compress&cs=tinysrgb&w=1920";

const MaskedLine = ({ children, delay = 0, className = "" }) => (
  <span className={`block overflow-hidden ${className}`}>
    <motion.span
      className="block"
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} data-testid="hero-section" className="relative h-[100svh] overflow-hidden bg-void">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Malatang hotpot with spicy broth"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-10 flex h-full flex-col">
        <header className="flex items-center justify-between px-6 pt-6 md:px-12 md:pt-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-xl tracking-wide text-bone md:text-2xl"
            data-testid="brand-mark"
          >
            Yangguofu <span className="text-chili">杨国福</span>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            href="tel:94491913"
            data-testid="hero-call-link"
            className="flex items-center gap-2 text-sm tracking-widest text-bone/90 transition-colors duration-300 hover:text-chili"
          >
            <Phone className="h-4 w-4" /> 9449 1913
          </motion.a>
        </header>

        <div className="flex flex-1 flex-col justify-end px-6 pb-24 md:px-12 md:pb-28">
          <MaskedLine delay={0.15}>
            <span className="mb-6 inline-flex items-center gap-2 border border-bone/30 px-4 py-2 text-xs tracking-[0.3em] text-bone/80 uppercase">
              Malatang · Ulaanbaatar
            </span>
          </MaskedLine>
          <h1 className="font-serif font-light leading-[0.95] tracking-tight text-bone">
            <MaskedLine delay={0.3} className="text-5xl sm:text-7xl lg:text-8xl">
              The best malatang
            </MaskedLine>
            <MaskedLine delay={0.45} className="text-5xl sm:text-7xl lg:text-8xl">
              soup <em className="text-chili not-italic font-semibold">in UB.</em>
            </MaskedLine>
          </h1>
          <MaskedLine delay={0.65} className="mt-8 max-w-xl">
            <span className="block text-sm leading-relaxed text-bone/80 md:text-base">
              Pick your ingredients, choose your broth, pay by weight. Authentic
              Chinese malatang on Peace Avenue — dine in or take away.
            </span>
          </MaskedLine>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollToId("#preorder")}
              data-testid="hero-preorder-button"
              className="bg-chili px-8 py-4 text-sm font-medium tracking-widest text-bone uppercase transition-colors duration-300 hover:bg-chiliDark"
            >
              Pre-order now
            </button>
            <a
              href="tel:94491913"
              data-testid="hero-call-button"
              className="flex items-center gap-2 border border-bone/40 px-8 py-4 text-sm tracking-widest text-bone uppercase transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-void"
            >
              <Phone className="h-4 w-4" /> Call 9449 1913
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs tracking-widest text-bone/70 uppercase"
            data-testid="hero-trust-strip"
          >
            <span className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-chili text-chili" />
              ))}
              <span className="ml-2">5.0 · 14 Google reviews</span>
            </span>
            <span>₮20,000–30,000 per person</span>
            <span className="hidden items-center gap-2 md:flex">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" /> Scroll
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
