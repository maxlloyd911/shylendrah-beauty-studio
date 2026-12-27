import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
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
      </div>
    </MotionConfig>
  );
}
