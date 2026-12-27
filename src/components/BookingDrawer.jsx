import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Info,
  MessageSquare,
  Phone,
  RotateCcw,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

const STEPS = [
  { id: 1, shortLabel: "1. Service", label: "Service" },
  { id: 2, shortLabel: "2. Date & Time", label: "Date & Time" },
  { id: 3, shortLabel: "3. Your Details", label: "Your Details" },
];

export default function BookingDrawer({
  isOpen,
  initialServiceId,
  initialSlotLabel,
  initialLookTitle,
  onClose,
}) {
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(() => {
    if (!isOpen || !initialServiceId) return null;
    const match = STUDIO_DATA.services.find((s) => s.id === initialServiceId);
    return match ? match.id : null;
  });
  const [selectedSlotId, setSelectedSlotId] = useState(() => {
    if (!isOpen || !initialSlotLabel) return null;
    const match = STUDIO_DATA.booking.sampleSlots.find(
      (slot) => slot.label.toLowerCase() === initialSlotLabel.trim().toLowerCase()
    );
    return match ? match.id : null;
  });
  const [lookTitle, setLookTitle] = useState(() =>
    isOpen && initialLookTitle ? initialLookTitle.trim() : ""
  );
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [styleNote, setStyleNote] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 640px)").matches
      : true
  );

  const scrollBodyRef = useRef(null);
  const closeButtonRef = useRef(null);

  const services = STUDIO_DATA.services;
  const sampleSlots = STUDIO_DATA.booking.sampleSlots;

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) || null,
    [services, selectedServiceId]
  );

  const selectedSlot = useMemo(
    () => sampleSlots.find((s) => s.id === selectedSlotId) || null,
    [sampleSlots, selectedSlotId]
  );

  // Track desktop vs mobile breakpoint for directional slide animation
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mediaQuery = window.matchMedia("(min-width: 640px)");
    const handleChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Sync incoming initial props whenever the drawer opens
  useEffect(() => {
    if (!isOpen) return;

    const matchedService = initialServiceId
      ? services.find((s) => s.id === initialServiceId)
      : null;

    const matchedSlot = initialSlotLabel
      ? sampleSlots.find(
          (slot) =>
            slot.label.toLowerCase() === initialSlotLabel.trim().toLowerCase()
        )
      : null;

    setSelectedServiceId(matchedService ? matchedService.id : null);
    setSelectedSlotId(matchedSlot ? matchedSlot.id : null);
    setLookTitle(initialLookTitle ? initialLookTitle.trim() : "");
    setFullName("");
    setWhatsapp("");
    setStyleNote("");
    setErrors({});
    setIsSubmitted(false);
    setStep(1);
  }, [isOpen, initialServiceId, initialSlotLabel, initialLookTitle, services, sampleSlots]);

  // Body scroll lock & focus management while open
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Scroll drawer content cleanly to top when changing step or submitting
  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, isSubmitted]);

  const handleStepNavigation = (targetStep) => {
    if (isSubmitted) return;
    if (targetStep < step) {
      setStep(targetStep);
      return;
    }
    if (targetStep === 2 && selectedService) {
      setStep(2);
    } else if (targetStep === 3 && selectedService && selectedSlot) {
      setStep(3);
    }
  };

  const handleResetFlow = () => {
    setSelectedServiceId(null);
    setSelectedSlotId(null);
    setLookTitle("");
    setFullName("");
    setWhatsapp("");
    setStyleNote("");
    setErrors({});
    setIsSubmitted(false);
    setStep(1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    const trimmedName = fullName.trim();
    const trimmedWhatsapp = whatsapp.trim();
    const digitCount = trimmedWhatsapp.replace(/\D/g, "").length;

    if (!trimmedName) {
      nextErrors.fullName = "Please enter your full name to preview your request.";
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = "Please enter at least 2 characters for your name.";
    }

    if (!trimmedWhatsapp) {
      nextErrors.whatsapp = "Please enter a WhatsApp number for the preview summary.";
    } else if (digitCount < 7) {
      nextErrors.whatsapp = `Please enter a valid number (e.g. ${STUDIO_DATA.brand.whatsappPlaceholder}).`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  const drawerMotionProps = isDesktop
    ? {
        initial: { x: "100%", y: 0, opacity: 0.92 },
        animate: { x: 0, y: 0, opacity: 1 },
        exit: { x: "100%", y: 0, opacity: 0.92 },
      }
    : {
        initial: { y: "100%", x: 0, opacity: 0.95 },
        animate: { y: 0, x: 0, opacity: 1 },
        exit: { y: "100%", x: 0, opacity: 0.95 },
      };

  const clientFirstName = fullName.trim().split(/\s+/)[0] || "Guest";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-end sm:items-stretch"
          data-booking-drawer="open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          {/* Dimmed linen-charcoal backdrop */}
          <motion.div
            key="booking-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={() => onClose?.()}
            className="fixed inset-0 bg-[#1C1917]/45 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Drawer / Bottom Sheet Panel */}
          <motion.aside
            key="booking-panel"
            {...drawerMotionProps}
            transition={{ type: "spring", damping: 32, stiffness: 310, mass: 0.9 }}
            className="relative z-10 flex w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-t border-[#C6A57B]/35 bg-[#FAF9F6] text-[#1C1917] shadow-[0_-16px_50px_-12px_rgba(28,25,23,0.28)] max-h-[94dvh] sm:h-full sm:max-h-none sm:rounded-none sm:border-t-0 sm:border-l sm:shadow-[-20px_0_60px_-15px_rgba(28,25,23,0.22)]"
          >
            {/* Mobile drag handle indicator */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#1C1917]/15" />
            </div>

            {/* Pinned Header */}
            <header className="shrink-0 border-b border-[#1C1917]/10 bg-[#FAF9F6] px-5 pt-3 pb-4 sm:px-6 sm:pt-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C6A57B]">
                      {STUDIO_DATA.brand.name}
                    </span>
                    <span className="rounded-full border border-[#C6A57B]/45 bg-[#F3EEEA] px-2 py-0.5 text-[10px] font-medium text-[#57534E]">
                      Preview
                    </span>
                  </div>
                  <h2
                    id="booking-drawer-title"
                    className="mt-1 font-serif text-[26px] leading-tight font-medium text-[#1C1917]"
                  >
                    {isSubmitted ? "Preview Confirmed" : "Reserve Your Set"}
                  </h2>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => onClose?.()}
                  aria-label="Close booking drawer"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1C1917]/12 bg-[#F3EEEA]/70 text-[#1C1917] transition-colors hover:border-[#C6A57B] hover:bg-[#F3EEEA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* 3-Step Visual Progress Header */}
              {!isSubmitted && (
                <nav
                  aria-label="Booking steps"
                  className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3EEEA]/85 p-1 border border-[#1C1917]/6"
                >
                  {STEPS.map((item) => {
                    const isActive = step === item.id;
                    const isCompleted = step > item.id;
                    const canJumpForward =
                      (item.id === 2 && Boolean(selectedService)) ||
                      (item.id === 3 && Boolean(selectedService && selectedSlot));
                    const isClickable = isCompleted || canJumpForward;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!isClickable && !isActive}
                        onClick={() => handleStepNavigation(item.id)}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[10.5px] font-medium transition-all sm:gap-1.5 sm:px-2 sm:text-[11px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] ${
                          isActive
                            ? "bg-[#1C1917] text-[#FAF9F6] shadow-xs"
                            : isCompleted
                              ? "bg-[#FAF9F6] text-[#1C1917] hover:bg-white cursor-pointer border border-[#C6A57B]/45"
                              : canJumpForward
                                ? "text-[#57534E] hover:bg-[#FAF9F6]/70 cursor-pointer"
                                : "text-[#78716C]/70 cursor-not-allowed"
                        }`}
                      >
                        {isCompleted && (
                          <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#C6A57B] text-[#FAF9F6]">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                        <span className="truncate">{item.shortLabel}</span>
                      </button>
                    );
                  })}
                </nav>
              )}
            </header>

            {/* Scrollable Step Body */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-5 py-5 sm:px-6"
            >
              <AnimatePresence mode="wait">
                {/* STEP 1 — CHOOSE SERVICE */}
                {!isSubmitted && step === 1 && (
                  <motion.div
                    key="booking-step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#78716C]">
                        Step 1 of 3
                      </p>
                      <h3 className="mt-0.5 font-serif text-2xl font-medium text-[#1C1917]">
                        Choose Your Treatment
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                        Every set includes dry cuticle prep, structured apex care, and our
                        glass-gloss finish.
                      </p>
                    </div>

                    {/* Refined Lookbook Inspiration Chip + Pre-selected Slot Chip */}
                    {(lookTitle || selectedSlot) && (
                      <div className="flex flex-wrap gap-2">
                        {lookTitle && (
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A57B]/55 bg-[#E6C9C4]/30 px-3 py-1.5 text-xs text-[#1C1917]">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C6A57B]" />
                            <span className="text-[#57534E]">Inspired by:</span>
                            <span className="font-medium text-[#1C1917]">{lookTitle}</span>
                          </div>
                        )}
                        {selectedSlot && (
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A57B]/45 bg-[#F3EEEA] px-3 py-1.5 text-xs text-[#1C1917]">
                            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#C6A57B]" />
                            <span className="text-[#57534E]">Sample slot:</span>
                            <span className="font-medium text-[#1C1917]">
                              {selectedSlot.label}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* All 5 Services */}
                    <div className="space-y-2.5" role="radiogroup" aria-label="Studio services">
                      {services.map((service) => {
                        const isSelected = selectedServiceId === service.id;

                        return (
                          <button
                            key={service.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedServiceId(service.id)}
                            className={`group relative flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] ${
                              isSelected
                                ? "border-[#C6A57B] bg-[#F3EEEA] ring-1 ring-[#C6A57B]/45 shadow-[0_8px_24px_-12px_rgba(198,165,123,0.45)]"
                                : "border-[#1C1917]/10 bg-white/80 hover:border-[#C6A57B]/55 hover:bg-[#F3EEEA]/45"
                            }`}
                          >
                            {/* Thumbnail Preview */}
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#1C1917]/10 bg-[#F3EEEA]">
                              <img
                                src={service.thumbnail}
                                alt={service.thumbnailAlt}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>

                            {/* Details */}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-sm font-semibold leading-snug text-[#1C1917]">
                                      {service.name}
                                    </span>
                                    {service.badge && (
                                      <span className="rounded-full border border-[#9E1B24]/25 bg-[#9E1B24]/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#9E1B24]">
                                        {service.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#78716C]">
                                    <Clock className="h-3 w-3 text-[#C6A57B]" />
                                    <span>{service.duration}</span>
                                  </div>
                                </div>

                                <div className="flex shrink-0 flex-col items-end gap-1.5">
                                  <span className="font-serif text-lg font-semibold leading-none text-[#1C1917]">
                                    {service.priceFormatted}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                                      isSelected
                                        ? "border-[#C6A57B] bg-[#C6A57B] text-[#FAF9F6] scale-100"
                                        : "border-[#1C1917]/20 bg-transparent text-transparent scale-95"
                                    }`}
                                    aria-hidden="true"
                                  >
                                    <Check className="h-3 w-3 stroke-[3]" />
                                  </span>
                                </div>
                              </div>

                              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                                {service.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 — PICK DATE & SAMPLE TIME */}
                {!isSubmitted && step === 2 && (
                  <motion.div
                    key="booking-step-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="space-y-5"
                  >
                    {/* Selected Service Summary Strip */}
                    {selectedService && (
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#C6A57B]/45 bg-[#F3EEEA] p-3.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={selectedService.thumbnail}
                            alt={selectedService.thumbnailAlt}
                            className="h-11 w-11 shrink-0 rounded-xl border border-[#1C1917]/10 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#C6A57B]">
                              Selected Service
                            </p>
                            <p className="truncate text-sm font-semibold text-[#1C1917]">
                              {selectedService.name}
                            </p>
                            <p className="text-[11px] text-[#78716C]">
                              {selectedService.duration}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="font-serif text-lg font-semibold text-[#1C1917]">
                            {selectedService.priceFormatted}
                          </p>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-[11px] font-medium text-[#78716C] underline decoration-[#C6A57B]/70 underline-offset-2 transition-colors hover:text-[#1C1917]"
                          >
                            Change
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#78716C]">
                        Step 2 of 3
                      </p>
                      <h3 className="mt-0.5 font-serif text-2xl font-medium text-[#1C1917]">
                        Pick a Sample Time
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                        Choose a representative 1-on-1 studio opening for this interactive preview.
                      </p>
                    </div>

                    {/* Clickable Pill Grid of Sample Slots */}
                    <div
                      className="grid grid-cols-2 gap-2.5"
                      role="radiogroup"
                      aria-label="Sample studio time slots"
                    >
                      {sampleSlots.map((slot) => {
                        const isSelected = selectedSlotId === slot.id;

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setSelectedSlotId(slot.id)}
                            className={`relative flex flex-col items-start rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] ${
                              isSelected
                                ? "border-[#C6A57B] bg-[#1C1917] text-[#FAF9F6] shadow-[0_10px_24px_-10px_rgba(28,25,23,0.45)]"
                                : slot.featured
                                  ? "border-[#C6A57B]/55 bg-[#F3EEEA]/75 text-[#1C1917] hover:border-[#C6A57B] hover:bg-[#F3EEEA]"
                                  : "border-[#1C1917]/12 bg-white/80 text-[#1C1917] hover:border-[#C6A57B]/65 hover:bg-[#F3EEEA]/50"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span
                                className={`text-[10px] font-semibold tracking-[0.14em] uppercase ${
                                  isSelected
                                    ? "text-[#E6C9C4]"
                                    : slot.featured
                                      ? "text-[#9E1B24]"
                                      : "text-[#78716C]"
                                }`}
                              >
                                {slot.featured ? "Next Open" : "Sample Slot"}
                              </span>

                              {isSelected ? (
                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A57B] text-[#1C1917]">
                                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                                </span>
                              ) : (
                                <Calendar
                                  className={`h-3.5 w-3.5 ${
                                    slot.featured ? "text-[#C6A57B]" : "text-[#78716C]/60"
                                  }`}
                                />
                              )}
                            </div>

                            <span className="mt-1.5 text-sm font-semibold tracking-tight">
                              {slot.label}
                            </span>

                            <span
                              className={`mt-0.5 text-[11px] ${
                                isSelected ? "text-[#FAF9F6]/70" : "text-[#78716C]"
                              }`}
                            >
                              {slot.day}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Calm Studio Note */}
                    <div className="rounded-2xl border border-[#1C1917]/8 bg-[#F3EEEA]/55 p-3.5">
                      <div className="flex items-start gap-2.5">
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A57B]" />
                        <div className="text-xs leading-relaxed text-[#57534E]">
                          <p className="font-medium text-[#1C1917]">
                            Unhurried 1-on-1 Sanctuary Schedule
                          </p>
                          <p className="mt-0.5">
                            Sample hours: Tue–Fri 09:00–17:30 • Sat 08:30–14:30. Live real-time
                            availability syncs at launch.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 — CLIENT DETAILS */}
                {!isSubmitted && step === 3 && (
                  <motion.div
                    key="booking-step-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="space-y-5"
                  >
                    {/* Compact Summary Strip */}
                    {selectedService && selectedSlot && (
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#C6A57B]/45 bg-[#F3EEEA] px-4 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#1C1917]">
                            {selectedService.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#57534E]">
                            <Calendar className="h-3.5 w-3.5 text-[#C6A57B]" />
                            <span>{selectedSlot.label}</span>
                            <span className="text-[#78716C]">•</span>
                            <span>{selectedService.duration}</span>
                          </p>
                        </div>
                        <span className="shrink-0 font-serif text-lg font-semibold text-[#1C1917]">
                          {selectedService.priceFormatted}
                        </span>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#78716C]">
                        Step 3 of 3
                      </p>
                      <h3 className="mt-0.5 font-serif text-2xl font-medium text-[#1C1917]">
                        Your Details
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                        Enter sample details below to see the instant preview confirmation
                        experience.
                      </p>
                    </div>

                    <form
                      id="booking-details-form"
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-4"
                    >
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="booking-full-name"
                          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1C1917]"
                        >
                          <User className="h-3.5 w-3.5 text-[#C6A57B]" />
                          <span>Full Name</span>
                          <span className="text-[#9E1B24]" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="booking-full-name"
                          type="text"
                          autoComplete="name"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) {
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          placeholder="e.g. Amara Khumalo"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? "booking-name-error" : undefined}
                          className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 transition-colors focus:outline-none focus:ring-2 ${
                            errors.fullName
                              ? "border-[#9E1B24]/70 focus:border-[#9E1B24] focus:ring-[#9E1B24]/20"
                              : "border-[#1C1917]/15 focus:border-[#C6A57B] focus:ring-[#C6A57B]/25"
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="booking-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* WhatsApp Number */}
                      <div>
                        <label
                          htmlFor="booking-whatsapp"
                          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#1C1917]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#C6A57B]" />
                          <span>WhatsApp Number</span>
                          <span className="text-[#9E1B24]" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="booking-whatsapp"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            if (errors.whatsapp) {
                              setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                            }
                          }}
                          placeholder={STUDIO_DATA.brand.whatsappPlaceholder}
                          aria-invalid={Boolean(errors.whatsapp)}
                          aria-describedby={
                            errors.whatsapp ? "booking-whatsapp-error" : "booking-whatsapp-hint"
                          }
                          className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 transition-colors focus:outline-none focus:ring-2 ${
                            errors.whatsapp
                              ? "border-[#9E1B24]/70 focus:border-[#9E1B24] focus:ring-[#9E1B24]/20"
                              : "border-[#1C1917]/15 focus:border-[#C6A57B] focus:ring-[#C6A57B]/25"
                          }`}
                        />
                        {errors.whatsapp ? (
                          <p
                            id="booking-whatsapp-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            {errors.whatsapp}
                          </p>
                        ) : (
                          <p
                            id="booking-whatsapp-hint"
                            className="mt-1.5 text-[11px] text-[#78716C]"
                          >
                            Preview only — nothing is sent or stored externally.
                          </p>
                        )}
                      </div>

                      {/* Optional Style / Shape Note */}
                      <div>
                        <label
                          htmlFor="booking-style-note"
                          className="mb-1.5 flex items-center justify-between text-xs font-semibold tracking-wide text-[#1C1917]"
                        >
                          <span className="flex items-center gap-1.5">
                            <MessageSquare className="h-3.5 w-3.5 text-[#C6A57B]" />
                            <span>Style / Shape Note</span>
                          </span>
                          <span className="font-normal text-[#78716C]">Optional</span>
                        </label>
                        <textarea
                          id="booking-style-note"
                          rows={3}
                          value={styleNote}
                          onChange={(e) => setStyleNote(e.target.value)}
                          placeholder="e.g. Short almond, sheer blush finish"
                          className="w-full resize-none rounded-xl border border-[#1C1917]/15 bg-white px-3.5 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 transition-colors focus:border-[#C6A57B] focus:outline-none focus:ring-2 focus:ring-[#C6A57B]/25"
                        />
                        {lookTitle && !styleNote.trim() && (
                          <button
                            type="button"
                            onClick={() => setStyleNote(`Inspired by ${lookTitle}`)}
                            className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#C6A57B]/45 bg-[#F3EEEA] px-2.5 py-1 text-[11px] font-medium text-[#57534E] transition-colors hover:border-[#C6A57B] hover:text-[#1C1917]"
                          >
                            <Sparkles className="h-3 w-3 text-[#C6A57B]" />
                            <span>Add note: “{lookTitle}”</span>
                          </button>
                        )}
                      </div>
                    </form>
                  </motion.div>
                )}

                {/* CONFIRMATION SUMMARY VIEW */}
                {isSubmitted && selectedService && selectedSlot && (
                  <motion.div
                    key="booking-confirmation"
                    initial={{ opacity: 0, scale: 0.97, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center pt-2 text-center"
                  >
                    {/* Champagne Gold Check Emblem */}
                    <motion.div
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        delay: 0.08,
                        type: "spring",
                        stiffness: 320,
                        damping: 20,
                      }}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A57B]/50 bg-[#E6C9C4]/30 p-2"
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-[#C6A57B] text-[#FAF9F6] shadow-md">
                        <Check className="h-6 w-6 stroke-[2.6]" />
                      </div>
                    </motion.div>

                    <h3 className="mt-4 font-serif text-[28px] leading-tight font-medium text-[#1C1917]">
                      Your Preview Request is Ready
                    </h3>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#57534E]">
                      Thank you, {clientFirstName}. Below is a live preview of your studio
                      appointment summary.
                    </p>

                    {/* Exact Required Preview Mode Pill Badge */}
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C6A57B]/70 bg-[#F3EEEA] px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] shadow-2xs">
                      <span
                        className="h-2 w-2 rounded-full bg-[#C6A57B]"
                        aria-hidden="true"
                      />
                      <span>{STUDIO_DATA.booking.previewBadge}</span>
                    </div>

                    {/* Clean Luxury Summary Card */}
                    <div className="mt-5 w-full rounded-2xl border border-[#C6A57B]/45 bg-[#F3EEEA]/75 p-5 text-left">
                      <div className="flex items-start justify-between gap-3 border-b border-[#1C1917]/10 pb-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={selectedService.thumbnail}
                            alt={selectedService.thumbnailAlt}
                            className="h-12 w-12 shrink-0 rounded-xl border border-[#1C1917]/10 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#C6A57B]">
                              Chosen Set
                            </p>
                            <p className="text-sm font-semibold text-[#1C1917]">
                              {selectedService.name}
                            </p>
                            <p className="text-[11px] text-[#78716C]">
                              {selectedService.duration}
                            </p>
                          </div>
                        </div>

                        <p className="shrink-0 font-serif text-xl font-semibold text-[#1C1917]">
                          {selectedService.priceFormatted}
                        </p>
                      </div>

                      <dl className="mt-4 space-y-3 text-xs">
                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-[#78716C]">Sample Slot</dt>
                          <dd className="font-semibold text-[#1C1917]">
                            {selectedSlot.label}
                          </dd>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-[#78716C]">Client Name</dt>
                          <dd className="font-semibold text-[#1C1917]">{fullName.trim()}</dd>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-[#78716C]">WhatsApp</dt>
                          <dd className="font-semibold text-[#1C1917]">{whatsapp.trim()}</dd>
                        </div>

                        {lookTitle && (
                          <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#78716C]">Inspired By</dt>
                            <dd className="font-medium text-[#1C1917]">{lookTitle}</dd>
                          </div>
                        )}

                        {styleNote.trim() && (
                          <div className="border-t border-[#1C1917]/10 pt-3">
                            <dt className="text-[#78716C]">Style / Shape Note</dt>
                            <dd className="mt-1 rounded-xl bg-[#FAF9F6] px-3 py-2 text-xs leading-relaxed text-[#1C1917] border border-[#1C1917]/8">
                              {styleNote.trim()}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pinned Footer Actions */}
            <footer className="shrink-0 border-t border-[#1C1917]/10 bg-[#FAF9F6]/95 px-5 py-4 backdrop-blur-xs sm:px-6">
              {!isSubmitted && step === 1 && (
                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={!selectedService}
                    onClick={() => setStep(2)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-5 py-3.5 text-sm font-medium text-[#FAF9F6] transition-all hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#1C1917]/25 disabled:text-[#FAF9F6]/80"
                  >
                    <span>Continue to Date &amp; Time</span>
                    <ArrowRight className="h-4 w-4 text-[#C6A57B]" />
                  </button>
                  {!selectedService && (
                    <p className="text-center text-[11px] text-[#78716C]">
                      Select one of our 5 studio treatments above to continue.
                    </p>
                  )}
                </div>
              )}

              {!isSubmitted && step === 2 && (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-[#1C1917]/15 bg-[#F3EEEA]/70 px-4 py-3.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#C6A57B] hover:bg-[#F3EEEA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    disabled={!selectedSlot}
                    onClick={() => setStep(3)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C1917] px-5 py-3.5 text-sm font-medium text-[#FAF9F6] transition-all hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#1C1917]/25 disabled:text-[#FAF9F6]/80"
                  >
                    <span>Continue to Details</span>
                    <ArrowRight className="h-4 w-4 text-[#C6A57B]" />
                  </button>
                </div>
              )}

              {!isSubmitted && step === 3 && (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-[#1C1917]/15 bg-[#F3EEEA]/70 px-4 py-3.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#C6A57B] hover:bg-[#F3EEEA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    form="booking-details-form"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C1917] px-5 py-3.5 text-sm font-medium text-[#FAF9F6] transition-all hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2"
                  >
                    <span>Confirm Preview Booking</span>
                    <Sparkles className="h-4 w-4 text-[#C6A57B]" />
                  </button>
                </div>
              )}

              {isSubmitted && (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleResetFlow}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C6A57B]/65 bg-[#F3EEEA] px-4 py-3.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#C6A57B] hover:bg-[#E6C9C4]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#C6A57B]" />
                    <span>Book Another Set</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onClose?.()}
                    className="flex flex-1 items-center justify-center rounded-full bg-[#1C1917] px-5 py-3.5 text-sm font-medium text-[#FAF9F6] transition-all hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2"
                  >
                    Done
                  </button>
                </div>
              )}
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
