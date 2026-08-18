import { Phone, MessageCircle, Navigation, ClipboardList } from "lucide-react";
import { scrollToId } from "@/App";
import { useLang } from "@/i18n";

const MAPS_URL = "https://maps.app.goo.gl/z47fVzxRwqkzDTq97";
const WA_URL = "https://wa.me/97694491913";

export default function StickyBar() {
  const { t } = useLang();
  return (
    <div
      data-testid="sticky-contact-bar"
      className="fixed bottom-0 left-0 z-50 w-full border-t border-black/10 bg-white/70 backdrop-blur-xl"
    >
      <div className="grid grid-cols-4 divide-x divide-black/10">
        <a
          href="tel:94491913"
          data-testid="sticky-call-button"
          className="flex items-center justify-center gap-2 py-4 text-xs font-medium tracking-widest text-void uppercase transition-colors duration-300 hover:bg-chili hover:text-bone"
        >
          <Phone className="h-4 w-4" /> <span className="hidden sm:inline">{t.bar.call}</span> 9449 1913
        </a>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="sticky-whatsapp-button"
          className="flex items-center justify-center gap-2 py-4 text-xs font-medium tracking-widest text-void uppercase transition-colors duration-300 hover:bg-chili hover:text-bone"
        >
          <MessageCircle className="h-4 w-4" /> {t.bar.whatsapp}
        </a>
        <button
          onClick={() => scrollToId("#preorder")}
          data-testid="sticky-preorder-button"
          className="flex items-center justify-center gap-2 py-4 text-xs font-medium tracking-widest text-void uppercase transition-colors duration-300 hover:bg-chili hover:text-bone"
        >
          <ClipboardList className="h-4 w-4" /> {t.bar.preorder}
        </button>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="sticky-directions-button"
          className="flex items-center justify-center gap-2 py-4 text-xs font-medium tracking-widest text-void uppercase transition-colors duration-300 hover:bg-chili hover:text-bone"
        >
          <Navigation className="h-4 w-4" /> {t.bar.directions}
        </a>
      </div>
    </div>
  );
}
