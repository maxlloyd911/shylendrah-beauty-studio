import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Sparkles, X } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

function buildCheckerboardItems(activeFilter, nails, quotes) {
  if (activeFilter === "All") {
    const grid = [];
    for (let i = 0; i < nails.length; i += 1) {
      grid.push({ type: "nail", data: nails[i], key: nails[i].id });
      if (i < quotes.length) {
        grid.push({ type: "quote", data: quotes[i], key: quotes[i].id });
      }
    }
    return grid;
  }

  const filteredNails = nails.filter((nail) =>
    nail.categories.includes(activeFilter)
  );
  const count = filteredNails.length;

  if (count === 0) return [];

  // Choose alternation starting tile so 3-column grid stays a true 2D checkerboard
  // with full balanced rows (multiple of 3 whenever possible).
  const startWithQuote = (2 * count + 1) % 3 === 0 && (2 * count - 1) % 3 !== 0;
  const grid = [];
  let quoteCursor = 0;

  if (startWithQuote) {
    const firstQuote = quotes[quoteCursor % quotes.length];
    grid.push({
      type: "quote",
      data: firstQuote,
      key: `${activeFilter}-${firstQuote.id}-lead`,
    });
    quoteCursor += 1;
  }

  for (let i = 0; i < count; i += 1) {
    grid.push({
      type: "nail",
      data: filteredNails[i],
      key: `${activeFilter}-${filteredNails[i].id}`,
    });

    const isLastNail = i === count - 1;
    const needsTrailingQuote =
      startWithQuote || (count % 3 === 0 && isLastNail);

    if (!isLastNail || needsTrailingQuote) {
      const q = quotes[quoteCursor % quotes.length];
      grid.push({
        type: "quote",
        data: q,
        key: `${activeFilter}-${q.id}-${quoteCursor}`,
      });
      quoteCursor += 1;
    }
  }

  return grid;
}

export default function LookbookSection({ onOpenBooking }) {
  const { lookbook } = STUDIO_DATA;
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedNail, setSelectedNail] = useState(null);

  const gridItems = useMemo(
    () => buildCheckerboardItems(activeFilter, lookbook.nails, lookbook.quotes),
    [activeFilter, lookbook.nails, lookbook.quotes]
  );

  useEffect(() => {
    if (!selectedNail) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedNail(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNail]);

  const handleBookLook = (nail) => {
    setSelectedNail(null);
    onOpenBooking?.({
      serviceId: nail.serviceId,
      lookTitle: nail.title,
    });
  };

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#FAF9F6] border-t border-[#C6A57B]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0.96, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 mb-4">
              <span
                className="block w-9 h-px bg-[#C6A57B]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#78716C] font-medium">
                {lookbook.eyebrow}
              </span>
            </div>
            <h2
              id="lookbook-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal tracking-[-0.01em] text-[#1C1917] leading-[1.08]"
            >
              {lookbook.heading}
            </h2>
            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#57534E]">
              {lookbook.subheading}
            </p>
          </div>

          {/* Client-Side Filter Pills */}
          <div
            role="group"
            aria-label="Filter lookbook by nail style"
            className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 shrink-0"
          >
            {lookbook.filters.map((filter) => {
              const isActive = activeFilter === filter;
              const slug = filter.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              return (
                <button
                  key={filter}
                  id={`lookbook-filter-${slug}`}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Filter lookbook by ${filter}`}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-[11.5px] sm:text-xs tracking-[0.12em] uppercase font-medium transition-all duration-250 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] ${
                    isActive
                      ? "bg-[#1C1917] text-[#FAF9F6] border border-[#C6A57B] ring-1 ring-[#C6A57B]/45 shadow-[0_8px_20px_-10px_rgba(28,25,23,0.45)]"
                      : "bg-[#FAF9F6] text-[#57534E] border border-[#C6A57B]/40 hover:border-[#C6A57B] hover:text-[#1C1917] hover:bg-[#F3EEEA]/70"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Signature 3-Column Instagram Checkerboard Grid */}
        <div
          id="lookbook-checkerboard-grid"
          className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-5 lg:gap-6"
        >
          {gridItems.map((item, idx) => {
            if (item.type === "quote") {
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.03, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="aspect-[4/5] bg-[#FFFFFF] border border-[#C6A57B]/25 rounded-lg sm:rounded-2xl flex flex-col items-center justify-center text-center px-2.5 sm:px-6 lg:px-8 select-none shadow-[0_6px_24px_-18px_rgba(28,25,23,0.12)]"
                >
                  <span
                    className="block w-4 sm:w-7 h-px bg-[#C6A57B]/65 mb-2.5 sm:mb-4"
                    aria-hidden="true"
                  />
                  <p className="font-serif italic text-[11px] leading-[1.35] sm:text-sm md:text-lg lg:text-xl text-[#1C1917] max-w-[18ch]">
                    {item.data.text}
                  </p>
                  <span
                    className="block w-4 sm:w-7 h-px bg-[#C6A57B]/40 mt-2.5 sm:mt-4"
                    aria-hidden="true"
                  />
                </motion.div>
              );
            }

            const nail = item.data;
            return (
              <motion.button
                key={item.key}
                id={`lookbook-tile-${nail.id}`}
                type="button"
                onClick={() => setSelectedNail(nail)}
                aria-label={`Inspect ${nail.title} — ${nail.priceFormatted}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-lg sm:rounded-2xl bg-[#F3EEEA] border border-[#C6A57B]/25 text-left cursor-pointer shadow-[0_10px_28px_-18px_rgba(28,25,23,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                <img
                  src={nail.image}
                  alt={`${nail.title} — ${nail.subtitle}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Subtle Mobile Bottom Indicator (Unobtrusive) */}
                <div className="sm:hidden absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1917]/75 via-[#1C1917]/25 to-transparent px-2 pt-5 pb-1.5 flex items-end justify-between">
                  <span className="text-[9.5px] font-medium text-[#FAF9F6] tracking-wide leading-none">
                    {nail.priceFormatted}
                  </span>
                  <span className="text-[8.5px] uppercase tracking-[0.12em] text-[#E6C9C4] leading-none">
                    View
                  </span>
                </div>

                {/* Desktop & Tablet Editorial Hover Scrim */}
                <div className="hidden sm:flex absolute inset-0 flex-col justify-end p-4 md:p-5 bg-gradient-to-t from-[#1C1917]/82 via-[#1C1917]/28 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                  {nail.popular && (
                    <span className="self-start mb-auto inline-flex items-center rounded-full bg-[#9E1B24]/92 text-[#FAF9F6] px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase font-medium">
                      Signature Look
                    </span>
                  )}
                  <p className="font-serif text-base md:text-xl text-[#FAF9F6] leading-snug">
                    {nail.title}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#E6C9C4] tracking-wide">
                      {nail.priceFormatted}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.14em] text-[#FAF9F6]/90">
                      <span>Tap to inspect</span>
                      <ArrowRight className="w-3 h-3 text-[#C6A57B]" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lookbook Lightbox Modal */}
      <AnimatePresence>
        {selectedNail && (
          <motion.div
            id="lookbook-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-look-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelectedNail(null)}
            className="fixed inset-0 z-50 bg-[#1C1917]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              id="lookbook-lightbox-modal"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[26px] bg-[#FAF9F6] border border-[#C6A57B]/40 shadow-[0_32px_90px_-24px_rgba(28,25,23,0.45)]"
            >
              {/* Close Button */}
              <button
                id="lookbook-lightbox-close"
                type="button"
                onClick={() => setSelectedNail(null)}
                aria-label="Close look preview"
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#FAF9F6]/90 backdrop-blur-md border border-[#C6A57B]/40 text-[#1C1917] flex items-center justify-center hover:bg-[#F3EEEA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Nail Photography */}
                <div className="md:col-span-6 bg-[#F3EEEA] aspect-[4/5] md:aspect-auto md:min-h-[460px]">
                  <img
                    src={selectedNail.image}
                    alt={`${selectedNail.title} — ${selectedNail.subtitle}`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Editorial Details */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="text-[10.5px] tracking-[0.22em] uppercase text-[#78716C] font-medium">
                        Lookbook Detail
                      </span>
                      {selectedNail.popular && (
                        <span className="inline-flex items-center rounded-full bg-[#9E1B24] text-[#FAF9F6] px-2.5 py-0.5 text-[10px] tracking-[0.12em] uppercase font-medium">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3
                      id="lightbox-look-title"
                      className="font-serif text-3xl sm:text-[34px] font-normal text-[#1C1917] leading-[1.12]"
                    >
                      {selectedNail.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                      {selectedNail.subtitle}
                    </p>

                    {/* Structured Spec Rows */}
                    <dl className="mt-6 divide-y divide-[#C6A57B]/25 border-y border-[#C6A57B]/25 text-sm">
                      <div className="py-3 flex items-center justify-between gap-4">
                        <dt className="text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
                          Matching Service
                        </dt>
                        <dd className="text-right font-medium text-[#1C1917]">
                          {selectedNail.serviceName}
                        </dd>
                      </div>
                      <div className="py-3 flex items-center justify-between gap-4">
                        <dt className="text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
                          Finish
                        </dt>
                        <dd className="text-right text-[#1C1917] inline-flex items-center gap-1.5">
                          <Sparkles
                            className="w-3.5 h-3.5 text-[#C6A57B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{selectedNail.finish}</span>
                        </dd>
                      </div>
                      <div className="py-3 flex items-center justify-between gap-4">
                        <dt className="text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
                          Duration
                        </dt>
                        <dd className="text-right text-[#57534E] inline-flex items-center gap-1.5">
                          <Clock
                            className="w-3.5 h-3.5 text-[#C6A57B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{selectedNail.duration}</span>
                        </dd>
                      </div>
                      <div className="py-3.5 flex items-center justify-between gap-4">
                        <dt className="text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
                          Studio Price
                        </dt>
                        <dd className="font-serif text-2xl font-medium text-[#1C1917]">
                          {selectedNail.priceFormatted}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Book This Look CTA */}
                  <div className="mt-7">
                    <button
                      id="lookbook-lightbox-book-cta"
                      type="button"
                      onClick={() => handleBookLook(selectedNail)}
                      aria-label={`Book ${selectedNail.title} for ${selectedNail.priceFormatted}`}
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
