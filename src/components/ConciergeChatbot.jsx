import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

function createMessageId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getRandomTypingDelay() {
  return 650 + Math.floor(Math.random() * 251);
}

/**
 * Safely renders **bold** emphasis and newline bullets without dangerouslySetInnerHTML.
 */
function FormattedMessageText({ text }) {
  const lines = text.split("\n");

  const renderInline = (line) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold text-[#1C1917]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-1.5">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("•")) {
          return (
            <div key={index} className="flex items-start gap-2 pl-0.5">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A57B]"
                aria-hidden="true"
              />
              <span className="leading-relaxed">
                {renderInline(trimmed.replace(/^•\s*/, ""))}
              </span>
            </div>
          );
        }

        return (
          <p key={index} className="leading-relaxed">
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}

function buildInitialMessages() {
  return [
    {
      id: "welcome-msg",
      sender: "bot",
      text: STUDIO_DATA.chatbot.openingMessage,
      showQuickReplies: true,
    },
  ];
}

export default function ConciergeChatbot({
  isOpen,
  onToggleOpen,
  onOpenBooking,
}) {
  const [messages, setMessages] = useState(buildInitialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const timeoutsRef = useRef(new Set());

  const services = STUDIO_DATA.services;
  const chatbotData = STUDIO_DATA.chatbot;
  const featuredSlots = chatbotData.featuredSlots;

  const getServiceById = useCallback(
    (serviceId) => services.find((s) => s.id === serviceId) || null,
    [services]
  );

  // Cleanly clear all pending typing timers on unmount
  useEffect(() => {
    const activeTimers = timeoutsRef.current;
    return () => {
      activeTimers.forEach((timerId) => window.clearTimeout(timerId));
      activeTimers.clear();
    };
  }, []);

  // Auto-scroll smoothly whenever messages, typing indicator, or open state changes
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping, isOpen]);

  // Focus text input gently when chat opens on desktop
  useEffect(() => {
    if (!isOpen) return undefined;
    const isDesktopViewport =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 640px)").matches;
    if (!isDesktopViewport) return undefined;

    const timerId = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 180);
    timeoutsRef.current.add(timerId);

    return () => {
      window.clearTimeout(timerId);
      timeoutsRef.current.delete(timerId);
    };
  }, [isOpen]);

  // Keyboard accessibility: Escape closes chat (unless BookingDrawer is layered on top)
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (document.querySelector('[data-booking-drawer="open"]')) return;
      event.preventDefault();
      onToggleOpen?.(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onToggleOpen]);

  const queueBotReply = useCallback((replyPayload) => {
    setIsTyping(true);
    const delay = getRandomTypingDelay();

    const timerId = window.setTimeout(() => {
      timeoutsRef.current.delete(timerId);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId(),
          sender: "bot",
          ...replyPayload,
        },
      ]);
    }, delay);

    timeoutsRef.current.add(timerId);
  }, []);

  const appendUserAndRespond = useCallback(
    (userText, botPayload) => {
      setMessages((prev) => [
        ...prev,
        {
          id: createMessageId(),
          sender: "user",
          text: userText,
        },
      ]);
      queueBotReply(botPayload);
    },
    [queueBotReply]
  );

  // Reusable bot reply builders
  const buildPriceCardReply = useCallback(
    () => ({
      text: "Here is our transparent studio price guide—every appointment includes precision dry cuticle prep and our glass-gloss top seal:",
      type: "price-card",
    }),
    []
  );

  const buildVibePickerReply = useCallback(
    () => ({
      text: "I'd love to help you choose your set ✨ Which nail vibe feels most like you right now?",
      type: "vibe-picker",
    }),
    []
  );

  const buildSlotPickerReply = useCallback(
    (includeOpenDrawerCta = false) => ({
      text: includeOpenDrawerCta
        ? "I can open our preview booking drawer right away, or tap one of our next sample studio openings below to hold a time:"
        : "Here are our next sample studio openings. Tap any slot below to preview a simulated hold:",
      type: "slot-picker",
      cta: includeOpenDrawerCta
        ? { label: "Open Booking Drawer", payload: {} }
        : undefined,
    }),
    []
  );

  const buildPrepInfoReply = useCallback(
    () => ({
      text: `${chatbotData.prepReply}\n• Location: ${STUDIO_DATA.footer.locationValue}`,
      cta: { label: "Book a Set", payload: {} },
    }),
    [chatbotData.prepReply]
  );

  const handleQuickReply = (chip) => {
    if (isTyping) return;

    switch (chip.id) {
      case "prices":
        appendUserAndRespond(chip.label, buildPriceCardReply());
        break;
      case "choose":
        appendUserAndRespond(chip.label, buildVibePickerReply());
        break;
      case "slots":
        appendUserAndRespond(chip.label, buildSlotPickerReply(false));
        break;
      case "prep":
        appendUserAndRespond(chip.label, buildPrepInfoReply());
        break;
      default:
        appendUserAndRespond(chip.label, {
          text: chatbotData.fallbackReply,
          showQuickReplies: true,
        });
    }
  };

  const handleVibeSelect = (vibe) => {
    if (isTyping) return;
    const service = getServiceById(vibe.recommendedServiceId);

    appendUserAndRespond(vibe.label, {
      text: vibe.reply,
      recommendedService: service,
      cta: {
        label: "Book This Set",
        payload: { serviceId: vibe.recommendedServiceId },
      },
    });
  };

  const handleSlotSelect = (slotLabel) => {
    if (isTyping) return;

    appendUserAndRespond(slotLabel, {
      text: `Lovely choice ✨ I've noted **${slotLabel}** as a simulated preview hold for you. No live calendar slot has been booked yet—continue below to complete your preview request.`,
      previewHoldBadge: `Preview Hold • ${slotLabel}`,
      cta: {
        label: "Reserve in Preview Drawer",
        payload: { slotLabel },
      },
    });
  };

  const matchFreeTextIntent = useCallback(
    (rawInput) => {
      const normalized = rawInput.trim().toLowerCase();

      // 1. Price / Cost / ZAR
      if (
        /\b(price|prices|pricing|cost|costs|rate|rates|zar)\b|how much|r\s?400|r\s?450/i.test(
          normalized
        )
      ) {
        return buildPriceCardReply();
      }

      // 2. Nail art / Custom / Cherry / Black
      if (/\b(art|design|designs|custom|cherry|black)\b/i.test(normalized)) {
        const artService = getServiceById("polygel-nail-art");
        return {
          text: "For statement sets, cherry red gloss, jet black, or hand-painted accents, go with **Polygel with Nail Art** at **R 450.00** (Est. 90 min)—tailored 1-on-1 to your inspiration.",
          recommendedService: artService,
          cta: {
            label: "Book Nail Art",
            payload: { serviceId: "polygel-nail-art" },
          },
        };
      }

      // 3. French
      if (/\bfrench\b/i.test(normalized)) {
        const frenchService = getServiceById("french-nails-polygel");
        return {
          text: "Our crisp, hand-painted **French** and structured **French Nails (Polygel)** are both **R 450.00** (Est. 75 min)—a sheer petal-pink base finished with a razor-clean, mirror-gloss smile line.",
          recommendedService: frenchService,
          cta: {
            label: "Book French Set",
            payload: { serviceId: "french-nails-polygel" },
          },
        };
      }

      // 4. Polygel
      if (/\bpolygel\b/i.test(normalized)) {
        const polygelService = getServiceById("polygel-tips-plain");
        return {
          text: "Our **Polygel Tips (Plain Polygel)** are **R 400.00** (Est. 60 min) for a sheer, natural glass-gloss look. For elevated colour or crisp tips, **Polygel (Signature Finish)** and **French Nails (Polygel)** are **R 450.00** (Est. 75 min).",
          recommendedService: polygelService,
          cta: {
            label: "Book Polygel",
            payload: { serviceId: "polygel-tips-plain" },
          },
        };
      }

      // 5. Book / Appointment / Reserve
      if (
        /\b(book|booking|appointment|appointments|reserve|reservation)\b/i.test(
          normalized
        )
      ) {
        return buildSlotPickerReply(true);
      }

      // 6. Hours / Location / Address / Prep / Studio
      if (
        /\b(hours|hour|location|where|address|prep|prepare|studio)\b/i.test(
          normalized
        )
      ) {
        const hoursLine = STUDIO_DATA.footer.hours
          .map((h) => `${h.days}: ${h.time}`)
          .join(" • ");
        return {
          text: `**Studio Hours & Info (Preview)**\n• ${hoursLine}\n• Location: ${STUDIO_DATA.footer.locationValue}\n${chatbotData.prepReply}`,
          cta: { label: "Book a Set", payload: {} },
        };
      }

      // 7. Slots / Times / Availability
      if (
        /\b(slot|slots|time|times|available|availability|open|when)\b/i.test(
          normalized
        )
      ) {
        return buildSlotPickerReply(false);
      }

      // 8. Vibe / Help me choose
      if (/\b(choose|recommend|vibe|pick)\b/i.test(normalized)) {
        return buildVibePickerReply();
      }

      // 9. Friendly greetings
      if (/\b(hi|hello|hey|morning|afternoon)\b/i.test(normalized)) {
        return {
          text: "Hello & welcome to **Shylendrah Beauty Studio** ✨ I'm your preview studio concierge—how can I help with your next set today?",
          showQuickReplies: true,
        };
      }

      // 10. Graceful fallback with quick-reply chips
      return {
        text: chatbotData.fallbackReply,
        showQuickReplies: true,
      };
    },
    [
      buildPriceCardReply,
      buildSlotPickerReply,
      buildVibePickerReply,
      chatbotData.fallbackReply,
      chatbotData.prepReply,
      getServiceById,
    ]
  );

  const handleSendSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;

    setInputValue("");
    const matchedReply = matchFreeTextIntent(trimmed);
    appendUserAndRespond(trimmed, matchedReply);
  };

  const handleTriggerBooking = (payload = {}) => {
    onOpenBooking?.(payload);
  };

  return (
    <>
      {/* Chat Window Overlay + Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="concierge-mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onToggleOpen?.(false)}
            className="fixed inset-0 z-50 bg-[#1C1917]/35 backdrop-blur-[2px] sm:hidden"
            aria-hidden="true"
          />
        )}

        {isOpen && (
          <motion.section
            key="concierge-window"
            role="dialog"
            aria-modal="false"
            aria-label={chatbotData.assistantName}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", damping: 28, stiffness: 320, mass: 0.85 }}
            className="fixed inset-x-0 bottom-0 z-50 flex h-[82dvh] flex-col overflow-hidden rounded-t-3xl border border-[#C6A57B]/45 bg-[#FAF9F6] text-[#1C1917] shadow-[0_24px_64px_-16px_rgba(28,25,23,0.34)] sm:inset-x-auto sm:bottom-22 sm:right-5 sm:h-[560px] sm:max-h-[580px] sm:w-[360px] sm:rounded-2xl"
          >
              {/* Mobile sheet top handle */}
              <div
                className="flex justify-center bg-[#1C1917] pt-2 pb-0.5 sm:hidden"
                aria-hidden="true"
              >
                <span className="h-1 w-10 rounded-full bg-[#FAF9F6]/20" />
              </div>

              {/* Luxury Editorial Header */}
              <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#C6A57B]/45 bg-[#1C1917] px-4 py-3.5 text-[#FAF9F6]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A57B]/60 bg-[#C6A57B]/15 text-[#C6A57B]">
                    <Sparkles className="h-4 w-4" />
                    <span
                      className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#1C1917]"
                      title="Online"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-serif text-[19px] leading-tight font-medium tracking-wide text-[#FAF9F6]">
                      {chatbotData.assistantName}
                    </h2>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#FAF9F6]/75">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                        Online
                      </span>
                      <span className="rounded-full border border-[#C6A57B]/50 bg-[#C6A57B]/15 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#E6C9C4]">
                        {chatbotData.badgeText}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleOpen?.(false)}
                  aria-label="Close concierge chat"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FAF9F6]/15 bg-[#FAF9F6]/8 text-[#FAF9F6]/85 transition-colors hover:border-[#C6A57B]/70 hover:bg-[#FAF9F6]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              {/* Scrollable Messages Feed */}
              <div
                className="linen-texture flex-1 space-y-3.5 overflow-y-auto px-4 py-4"
                aria-live="polite"
              >
                {messages.map((msg) => {
                  const isUser = msg.sender === "user";

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      {/* Main Message Bubble */}
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] shadow-2xs ${
                          isUser
                            ? "rounded-br-md bg-[#1C1917] text-[#FAF9F6]"
                            : "rounded-bl-md border border-[#1C1917]/10 bg-white text-[#1C1917]"
                        }`}
                      >
                        {isUser ? (
                          <p className="leading-relaxed">{msg.text}</p>
                        ) : (
                          <FormattedMessageText text={msg.text} />
                        )}

                        {/* Simulated Hold Pill inside Bot Reply */}
                        {msg.previewHoldBadge && (
                          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#C6A57B]/60 bg-[#F3EEEA] px-2.5 py-1 text-[11px] font-semibold text-[#1C1917]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#C6A57B]" />
                            <span>{msg.previewHoldBadge}</span>
                          </div>
                        )}

                        {/* Inline Recommended Service Mini Card */}
                        {msg.recommendedService && (
                          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#C6A57B]/45 bg-[#F3EEEA]/80 p-2.5">
                            <img
                              src={msg.recommendedService.thumbnail}
                              alt={msg.recommendedService.thumbnailAlt}
                              className="h-11 w-11 shrink-0 rounded-lg border border-[#1C1917]/10 object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold text-[#1C1917]">
                                {msg.recommendedService.shortName}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#78716C]">
                                <Clock className="h-3 w-3 text-[#C6A57B]" />
                                <span>{msg.recommendedService.duration}</span>
                              </p>
                            </div>
                            <span className="shrink-0 font-serif text-base font-semibold text-[#1C1917]">
                              {msg.recommendedService.priceFormatted}
                            </span>
                          </div>
                        )}

                        {/* Crisp Mini Price Card inside Chat */}
                        {msg.type === "price-card" && (
                          <div className="mt-3 overflow-hidden rounded-xl border border-[#C6A57B]/50 bg-[#FAF9F6]">
                            <div className="flex items-center justify-between border-b border-[#C6A57B]/30 bg-[#F3EEEA] px-3 py-2">
                              <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#57534E]">
                                Studio Price List
                              </span>
                              <span className="text-[10px] font-semibold tracking-wider text-[#C6A57B]">
                                ZAR
                              </span>
                            </div>

                            <ul className="divide-y divide-[#1C1917]/8 px-3 py-1">
                              {services.map((service) => (
                                <li
                                  key={service.id}
                                  className="flex items-center justify-between gap-2 py-2"
                                >
                                  <div className="min-w-0">
                                    <p className="truncate text-xs font-medium text-[#1C1917]">
                                      {service.shortName}
                                    </p>
                                    <p className="text-[10.5px] text-[#78716C]">
                                      {service.duration}
                                    </p>
                                  </div>
                                  <span className="shrink-0 font-serif text-[15px] font-semibold text-[#1C1917]">
                                    {service.priceFormatted}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <div className="border-t border-[#1C1917]/8 bg-[#F3EEEA]/65 p-2.5">
                              <button
                                type="button"
                                onClick={() => handleTriggerBooking({})}
                                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1C1917] px-3.5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                              >
                                <span>Book a Set</span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A57B]" />
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Inline Booking CTA Button */}
                        {msg.cta && (
                          <button
                            type="button"
                            onClick={() => handleTriggerBooking(msg.cta.payload)}
                            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1C1917] px-3.5 py-2 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                          >
                            <span>{msg.cta.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A57B]" />
                          </button>
                        )}
                      </div>

                      {/* 3 Interactive Vibe Pills */}
                      {msg.type === "vibe-picker" && (
                        <div className="mt-2 flex max-w-[92%] flex-wrap gap-1.5">
                          {chatbotData.vibeOptions.map((vibe) => (
                            <button
                              key={vibe.id}
                              type="button"
                              disabled={isTyping}
                              onClick={() => handleVibeSelect(vibe)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A57B]/75 bg-[#F3EEEA] px-3 py-1.5 text-xs font-medium text-[#1C1917] transition-all hover:border-[#C6A57B] hover:bg-[#1C1917] hover:text-[#FAF9F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] disabled:cursor-not-allowed disabled:opacity-55"
                            >
                              <Sparkles className="h-3 w-3 text-[#C6A57B]" />
                              <span>{vibe.label}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* 3 Clickable Sample Time Slot Pills */}
                      {msg.type === "slot-picker" && (
                        <div className="mt-2 flex max-w-[94%] flex-wrap gap-1.5">
                          {featuredSlots.map((slotLabel) => (
                            <button
                              key={slotLabel}
                              type="button"
                              disabled={isTyping}
                              onClick={() => handleSlotSelect(slotLabel)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A57B]/80 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] shadow-2xs transition-all hover:border-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF9F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] disabled:cursor-not-allowed disabled:opacity-55"
                            >
                              <Calendar className="h-3 w-3 text-[#C6A57B]" />
                              <span>{slotLabel}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* 4 Quick-Reply Chips (Opening Message, Greeting & Fallback) */}
                      {msg.showQuickReplies && (
                        <div className="mt-2.5 flex max-w-[96%] flex-wrap gap-1.5">
                          {chatbotData.quickReplies.map((chip) => (
                            <button
                              key={chip.id}
                              type="button"
                              disabled={isTyping}
                              onClick={() => handleQuickReply(chip)}
                              className="rounded-full border border-[#C6A57B]/65 bg-[#F3EEEA] px-3 py-1.5 text-xs font-medium text-[#1C1917] transition-all hover:border-[#C6A57B] hover:bg-[#E6C9C4]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] disabled:cursor-not-allowed disabled:opacity-55"
                            >
                              {chip.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}

                {/* Realistic Animated Typing Dots Indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      key="typing-indicator"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="flex items-start"
                      aria-label="Concierge is typing"
                    >
                      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[#1C1917]/10 bg-white px-4 py-3 shadow-2xs">
                        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#C6A57B]" />
                        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#C6A57B]" />
                        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#C6A57B]" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div ref={messagesEndRef} />
              </div>

              {/* Persistent Compact Quick-Reply Bar once conversation progresses */}
              {messages.length > 1 && (
                <div className="no-scrollbar flex shrink-0 items-center gap-1.5 overflow-x-auto border-t border-[#1C1917]/8 bg-[#F3EEEA]/65 px-3 py-2">
                  {chatbotData.quickReplies.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={isTyping}
                      onClick={() => handleQuickReply(chip)}
                      className="shrink-0 rounded-full border border-[#C6A57B]/55 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#1C1917] transition-colors hover:border-[#C6A57B] hover:bg-[#E6C9C4]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Free-Text Input Bar */}
              <form
                onSubmit={handleSendSubmit}
                className="flex shrink-0 items-center gap-2 border-t border-[#1C1917]/10 bg-[#FAF9F6] px-3 py-2.5"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about prices, French, polygel, slots..."
                  aria-label="Message Shylendrah Concierge"
                  className="min-w-0 flex-1 rounded-full border border-[#1C1917]/14 bg-white px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-[#78716C]/80 transition-colors focus:border-[#C6A57B] focus:outline-none focus:ring-2 focus:ring-[#C6A57B]/25"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1C1917] text-[#FAF9F6] transition-all hover:bg-[#1C1917]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] disabled:cursor-not-allowed disabled:bg-[#1C1917]/30"
                >
                  <Send className="h-3.5 w-3.5 text-[#C6A57B]" />
                </button>
              </form>

              {/* Subtle Bottom Preview Disclaimer */}
              <div className="shrink-0 border-t border-[#1C1917]/8 bg-[#F3EEEA]/80 px-3 py-1.5 text-center text-[10.5px] text-[#78716C]">
                {chatbotData.disclaimer}
              </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher & Dismissible Nudge Bubble */}
      <div className="pointer-events-none fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2.5 sm:flex-row sm:items-center sm:gap-3">
        {/* Dismissible Floating Nudge Bubble */}
        <AnimatePresence>
          {!isOpen && !nudgeDismissed && (
            <motion.div
              key="concierge-nudge"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#C6A57B]/80 bg-[#FAF9F6] py-2 pr-2 pl-3.5 shadow-[0_12px_28px_-8px_rgba(28,25,23,0.22)]"
            >
              <button
                type="button"
                onClick={() => onToggleOpen?.(true)}
                className="cursor-pointer text-xs font-medium text-[#1C1917] transition-colors hover:text-[#9E1B24] focus:outline-none focus-visible:underline"
              >
                {chatbotData.nudgeText}
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setNudgeDismissed(true);
                }}
                aria-label="Dismiss chat suggestion"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#78716C] transition-colors hover:bg-[#F3EEEA] hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
              >
                <X className="h-3 w-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Concierge Trigger Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onToggleOpen?.(!isOpen)}
          aria-label={
            isOpen ? "Close studio concierge chat" : "Open studio concierge chat"
          }
          aria-expanded={isOpen}
          className={`pointer-events-auto concierge-breathe items-center justify-center gap-2 rounded-full border border-[#C6A57B]/80 bg-[#1C1917] text-[#FAF9F6] transition-colors hover:border-[#C6A57B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 ${
            isOpen
              ? "hidden h-13 w-13 sm:inline-flex"
              : "inline-flex h-13 w-13 sm:w-auto sm:px-4.5"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="icon-close"
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                <X className="h-5 w-5 text-[#FAF9F6]" />
              </motion.span>
            ) : (
              <motion.span
                key="icon-open"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex items-center gap-2"
              >
                <span className="relative flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-[#FAF9F6]" />
                  <Sparkles className="absolute -top-1.5 -right-1.5 h-3 w-3 text-[#C6A57B]" />
                </span>
                <span className="hidden text-xs font-medium tracking-wide text-[#FAF9F6] sm:inline">
                  Concierge
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
