import { motion } from "framer-motion";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

export default function ServiceMenuSection({ onOpenBooking, onOpenConcierge }) {
  const { serviceMenu, services } = STUDIO_DATA;

  return (
    <section
      id="price-list"
      aria-labelledby="price-list-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#F3EEEA]/55 border-y border-[#C6A57B]/25"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0.96, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-3.5 mb-4">
            <span className="block w-8 h-px bg-[#C6A57B]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#78716C] font-medium">
              {serviceMenu.eyebrow}
            </span>
            <span className="block w-8 h-px bg-[#C6A57B]" aria-hidden="true" />
          </div>

          <h2
            id="price-list-heading"
            className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-[-0.01em] text-[#1C1917] leading-[1.08]"
          >
            {serviceMenu.heading}
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#57534E]">
            {serviceMenu.subheading}
          </p>
        </motion.div>

        {/* Luxury Editorial Menu Ledger */}
        <motion.div
          initial={{ opacity: 0.96, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] bg-[#FAF9F6] border border-[#C6A57B]/35 shadow-[0_24px_60px_-28px_rgba(28,25,23,0.12)] overflow-hidden divide-y divide-[#C6A57B]/25"
        >
          {services.map((service) => (
            <div
              key={service.id}
              id={`service-row-${service.id}`}
              className="group p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6 hover:bg-[#F3EEEA]/45 transition-colors duration-300"
            >
              {/* Left: Thumbnail + Editorial Service Info */}
              <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#F3EEEA] border border-[#C6A57B]/30 shrink-0">
                  <img
                    src={service.thumbnail}
                    alt={service.thumbnailAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                    <h3 className="font-serif text-[22px] sm:text-[26px] font-normal text-[#1C1917] leading-tight">
                      {service.name}
                    </h3>
                    {service.popular && (
                      <span className="inline-flex items-center rounded-full bg-[#9E1B24] text-[#FAF9F6] px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase font-medium">
                        {service.badge || "Most Popular"}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-[13.5px] sm:text-sm leading-relaxed text-[#57534E] max-w-xl">
                    {service.description}
                  </p>

                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11.5px] tracking-[0.1em] uppercase text-[#78716C]">
                    <Clock
                      className="w-3.5 h-3.5 text-[#C6A57B]"
                      aria-hidden="true"
                    />
                    <span>{service.duration}</span>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Serif Price + Select CTA */}
              <div className="flex items-center justify-between sm:justify-end sm:flex-col sm:items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#C6A57B]/20 shrink-0">
                <p className="font-serif text-2xl sm:text-[28px] font-medium text-[#1C1917] tracking-tight whitespace-nowrap leading-none">
                  {service.priceFormatted}
                </p>

                <button
                  id={`service-select-${service.id}`}
                  type="button"
                  onClick={() => onOpenBooking?.({ serviceId: service.id })}
                  aria-label={`Select ${service.name} at ${service.priceFormatted}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1C1917] bg-transparent text-[#1C1917] px-5 py-2 text-[11.5px] tracking-[0.14em] uppercase font-medium hover:bg-[#1C1917] hover:text-[#FAF9F6] transition-all duration-250 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                >
                  <span>Select</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C6A57B]" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Subtle Custom Quote Concierge Note */}
        <div
          id="price-list-concierge-note"
          className="mt-7 sm:mt-8 flex items-center justify-center text-center"
        >
          <p className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[13.5px] sm:text-sm text-[#57534E]">
            <MessageCircle
              className="w-4 h-4 text-[#C6A57B] shrink-0"
              aria-hidden="true"
            />
            <span>{serviceMenu.footerNotePrefix.trim()}</span>
            <button
              id="service-menu-concierge-trigger"
              type="button"
              onClick={() => onOpenConcierge?.()}
              aria-label="Open studio concierge to preview a custom quote"
              className="font-medium text-[#1C1917] underline decoration-[#C6A57B] underline-offset-4 hover:text-[#9E1B24] hover:decoration-[#9E1B24] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] rounded-sm"
            >
              {serviceMenu.footerNoteAction}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
