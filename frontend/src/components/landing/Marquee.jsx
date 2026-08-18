import FastMarquee from "react-fast-marquee";
import { useLang } from "@/i18n";

export default function Marquee() {
  const { t } = useLang();
  return (
    <div data-testid="editorial-marquee" className="border-y border-black/10 bg-bone py-6">
      <FastMarquee speed={28} gradient={false} pauseOnHover>
        {t.marquee.map((item, i) => (
          <span
            key={i}
            className="mx-8 flex items-center gap-8 font-serif text-2xl tracking-widest text-void/80"
          >
            {item} <span className="text-chili">•</span>
          </span>
        ))}
      </FastMarquee>
    </div>
  );
}
