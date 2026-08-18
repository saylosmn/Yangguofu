import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { LangProvider } from "@/i18n";
import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import Manifesto from "@/components/landing/Manifesto";
import Menu from "@/components/landing/Menu";
import Reviews from "@/components/landing/Reviews";
import Booking from "@/components/landing/Booking";
import Location from "@/components/landing/Location";
import StickyBar from "@/components/landing/StickyBar";

export const scrollToId = (id) => {
  if (window.__lenis) {
    window.__lenis.scrollTo(id, { offset: -20, duration: 1.4 });
  } else {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  }
};

function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <LangProvider>
      <div className="App bg-bone text-[#1A1A1A]">
        <main className="pb-20">
          <Hero />
          <Marquee />
          <Manifesto />
          <Menu />
          <Reviews />
          <Booking />
          <Location />
        </main>
        <StickyBar />
        <Toaster position="top-center" />
      </div>
    </LangProvider>
  );
}

export default App;
