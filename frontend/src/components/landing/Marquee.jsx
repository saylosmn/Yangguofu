import FastMarquee from "react-fast-marquee";

const ITEMS = [
  "Yangguofu Malatang",
  "Best soup in UB",
  "Authentic Chinese",
  "Peace Avenue",
  "Open till 10 PM",
  "Dine-in · Takeaway",
];

export default function Marquee() {
  return (
    <div data-testid="editorial-marquee" className="border-y border-black/10 bg-bone py-6">
      <FastMarquee speed={28} gradient={false} pauseOnHover>
        {ITEMS.map((item, i) => (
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
