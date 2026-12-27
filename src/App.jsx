import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_DATA } from "./data/studioData";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import LookbookSection from "./components/LookbookSection";
import ServiceMenuSection from "./components/ServiceMenuSection";
import StudioExperience from "./components/StudioExperience";
import ClientLoveSection from "./components/ClientLoveSection";
import Footer from "./components/Footer";
import BookingDrawer from "./components/BookingDrawer";
import ConciergeChatbot from "./components/ConciergeChatbot";

export default function App() {
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    serviceId: null,
    slotLabel: null,
    lookTitle: null,
  });

  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  const handleOpenBooking = useCallback((options = {}) => {
    setBookingState({
      isOpen: true,
      serviceId: options.serviceId ?? null,
      slotLabel: options.slotLabel ?? null,
      lookTitle: options.lookTitle ?? null,
    });
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleOpenConcierge = useCallback(() => {
    setIsConciergeOpen(true);
  }, []);

  const handleToggleConcierge = useCallback((nextOpen) => {
    if (typeof nextOpen === "boolean") {
      setIsConciergeOpen(nextOpen);
    } else {
      setIsConciergeOpen((prev) => !prev);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] linen-texture">
        <Navbar onOpenBooking={handleOpenBooking} />

        <main>
          <HeroSection onOpenBooking={handleOpenBooking} />
          <LookbookSection onOpenBooking={handleOpenBooking} />
          <ServiceMenuSection
            onOpenBooking={handleOpenBooking}
            onOpenConcierge={handleOpenConcierge}
          />
          <StudioExperience />
          <ClientLoveSection onOpenBooking={handleOpenBooking} />
        </main>

        <Footer onOpenBooking={handleOpenBooking} />

        <BookingDrawer
          isOpen={bookingState.isOpen}
          initialServiceId={bookingState.serviceId}
          initialSlotLabel={bookingState.slotLabel}
          initialLookTitle={bookingState.lookTitle}
          onClose={handleCloseBooking}
        />

        <ConciergeChatbot
          isOpen={isConciergeOpen}
          onToggleOpen={handleToggleConcierge}
          onOpenBooking={handleOpenBooking}
        />

        <a
          id="paragon-tech-floating-badge"
          href={STUDIO_DATA.agencyBadge.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${STUDIO_DATA.agencyBadge.label} — Visit paragon-tech.co.za`}
          className="group fixed bottom-5 left-4 sm:left-5 z-40 inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6]/92 backdrop-blur-md border border-[#C6A57B]/55 px-3.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.04em] text-[#1C1917] shadow-[0_10px_28px_-10px_rgba(28,25,23,0.24)] hover:bg-[#1C1917] hover:text-[#FAF9F6] hover:border-[#C6A57B] transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
        >
          <span className="whitespace-nowrap">{STUDIO_DATA.agencyBadge.label}</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-[#C6A57B] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </MotionConfig>
  );
}
