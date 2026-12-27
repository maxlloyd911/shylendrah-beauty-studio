import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

export default function ClientLoveSection({ onOpenBooking }) {
  const { clientLove, brand } = STUDIO_DATA;
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    if (!activeStory) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveStory(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeStory]);

  const handleBookFromStory = (story) => {
    setActiveStory(null);
    onOpenBooking?.({ serviceId: story.serviceId });
  };

  return (
    <section
      id="client-love"
      aria-labelledby="client-love-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#F3EEEA]/45 border-t border-[#C6A57B]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0.96, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-4">
              <span
                className="block w-9 h-px bg-[#C6A57B]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#78716C] font-medium">
                {clientLove.eyebrow}
              </span>
            </div>

            <h2
              id="client-love-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal tracking-[-0.01em] text-[#1C1917] leading-[1.08]"
            >
              {clientLove.heading}
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#57534E]">
              {clientLove.subheading}
            </p>
          </div>

          <p className="xl:hidden inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#78716C] shrink-0">
            <span>Swipe client stories</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C6A57B]" aria-hidden="true" />
          </p>
        </motion.div>

        {/* 9:16 Instagram Story-Style Strip (Scrollable on Mobile/Tablet, 4-Col Editorial Grid on Desktop) */}
        <div
          id="client-stories-strip"
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 no-scrollbar xl:grid xl:grid-cols-4 xl:gap-6 xl:mx-0 xl:px-0 xl:pb-0 xl:overflow-visible"
        >
          {clientLove.stories.map((story, idx) => {
            const monogram = story.clientName
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <motion.button
                key={story.id}
                id={`client-story-card-${story.id}`}
                type="button"
                onClick={() => setActiveStory(story)}
                aria-label={`Read review story from ${story.handle} — ${story.serviceTag}`}
                initial={{ opacity: 0.96, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative shrink-0 w-[282px] sm:w-[300px] xl:w-auto aspect-[9/16] snap-center rounded-[24px] overflow-hidden bg-[#1C1917] border border-[#C6A57B]/35 text-left shadow-[0_20px_48px_-22px_rgba(28,25,23,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                {/* Story Portrait Image */}
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Subtle Top & Bottom Editorial Scrims */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1C1917]/72 via-[#1C1917]/30 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/42 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Story Progress Bars + Unclipped Handle Header */}
                <div className="absolute inset-x-0 top-0 p-3.5 sm:p-4">
                  <div className="grid grid-cols-3 gap-1.5 mb-3" aria-hidden="true">
                    <span className="h-[2px] rounded-full bg-[#FAF9F6]" />
                    <span className="h-[2px] rounded-full bg-[#FAF9F6]/40" />
                    <span className="h-[2px] rounded-full bg-[#FAF9F6]/40" />
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#E6C9C4]/95 border border-[#FAF9F6]/75 text-[#1C1917] text-[10.5px] font-semibold flex items-center justify-center shrink-0">
                      {monogram}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12.5px] font-semibold text-[#FAF9F6] tracking-wide whitespace-nowrap">
                          {story.handle}
                        </span>
                        <span className="text-[11px] text-[#FAF9F6]/75 shrink-0">
                          {story.timeAgo}
                        </span>
                      </div>
                      <span className="block text-[9.5px] tracking-[0.14em] uppercase text-[#E6C9C4] font-medium leading-tight mt-0.5">
                        {story.verifiedLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lower Glass Review Card */}
                <div className="absolute inset-x-3 bottom-3 sm:inset-x-3.5 sm:bottom-3.5 rounded-2xl bg-[#1C1917]/52 backdrop-blur-md border border-[#FAF9F6]/22 p-3.5 transition-colors duration-300 group-hover:bg-[#1C1917]/65 group-hover:border-[#C6A57B]/50">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[10.5px] tracking-wide text-[#E6C9C4] font-medium">
                      <Sparkles className="w-3 h-3 text-[#C6A57B] shrink-0" aria-hidden="true" />
                      <span>{brand.handle}</span>
                    </span>
                    {story.featured && (
                      <span className="text-[9px] uppercase tracking-[0.14em] text-[#C6A57B] shrink-0">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="font-serif italic text-[14.5px] sm:text-[15.5px] leading-[1.36] text-[#FAF9F6]">
                    &ldquo;{story.quote}&rdquo;
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-[#FAF9F6]/15 flex items-center justify-between gap-2">
                    <span className="text-[10.5px] leading-snug text-[#FAF9F6]/92 font-medium">
                      {story.serviceTag}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#C6A57B] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Story Preview Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            id="client-story-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-modal-handle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-50 bg-[#1C1917]/68 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              id="client-story-modal"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[26px] bg-[#FAF9F6] border border-[#C6A57B]/40 shadow-[0_32px_90px_-24px_rgba(28,25,23,0.45)]"
            >
              <button
                id="client-story-modal-close"
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close client story preview"
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#FAF9F6]/90 backdrop-blur-md border border-[#C6A57B]/40 text-[#1C1917] flex items-center justify-center hover:bg-[#F3EEEA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* 9:16 Story Frame */}
                <div className="md:col-span-5 bg-[#1C1917] aspect-[4/5] md:aspect-[9/16] relative">
                  <img
                    src={activeStory.image}
                    alt={activeStory.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-4 top-4 grid grid-cols-3 gap-1.5" aria-hidden="true">
                    <span className="h-[2px] rounded-full bg-[#FAF9F6]" />
                    <span className="h-[2px] rounded-full bg-[#FAF9F6]/45" />
                    <span className="h-[2px] rounded-full bg-[#FAF9F6]/45" />
                  </div>
                </div>

                {/* Story Review Details */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="inline-flex items-center rounded-full bg-[#F3EEEA] border border-[#C6A57B]/40 px-3 py-1 text-[10px] tracking-[0.16em] uppercase text-[#57534E] font-medium">
                        {activeStory.verifiedLabel}
                      </span>
                      <span className="text-xs text-[#78716C]">
                        {activeStory.timeAgo} ago
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2.5">
                      <h3
                        id="story-modal-handle"
                        className="font-serif text-3xl font-normal text-[#1C1917]"
                      >
                        {activeStory.handle}
                      </h3>
                      <span className="text-xs text-[#78716C]">
                        — {activeStory.clientName}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs tracking-wide text-[#C6A57B] font-medium">
                      Tagged {brand.handle}
                    </p>

                    <blockquote className="mt-6 py-5 border-y border-[#C6A57B]/25 font-serif italic text-xl sm:text-2xl leading-[1.45] text-[#1C1917]">
                      &ldquo;{activeStory.quote}&rdquo;
                    </blockquote>

                    <div className="mt-5">
                      <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#78716C]">
                        Worn Set
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#1C1917]">
                        {activeStory.serviceTag}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      id="client-story-modal-book-cta"
                      type="button"
                      onClick={() => handleBookFromStory(activeStory)}
                      aria-label={`Book this look (${activeStory.serviceTag})`}
                      className="group w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C1917] text-[#FAF9F6] px-6 py-3.5 text-xs tracking-[0.16em] uppercase font-medium border border-[#1C1917] hover:bg-[#2C2724] hover:border-[#C6A57B]/70 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
                    >
                      <span>Book This Look</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#C6A57B] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
