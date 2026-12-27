import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

export default function HeroSection({ onOpenBooking }) {
  const { hero } = STUDIO_DATA;

  return (
    <section
      id="top"
      aria-label="Shylendrah Beauty Studio Introduction"
      className="relative overflow-hidden bg-[#FAF9F6] linen-texture"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 xl:gap-16 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start"
          >
            {/* Whisper-Quiet Editorial Eyebrow with Fine Champagne Gold Rule */}
            <div className="flex items-center gap-3.5 mb-6 sm:mb-7">
              <span
                className="block w-9 sm:w-11 h-px bg-[#C6A57B]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#78716C] font-medium">
                {hero.eyebrow}
              </span>
            </div>

            {/* Single Editorial Serif H1 */}
            <h1 className="font-serif font-normal text-[2.85rem] sm:text-[3.85rem] lg:text-[4.35rem] xl:text-[4.85rem] leading-[1.03] tracking-[-0.015em] text-[#1C1917]">
              <span className="block">{hero.headline}</span>
              <span className="block italic font-light text-[#1C1917] mt-1">
                {hero.headlineSecondLine}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 sm:mt-7 text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.75] text-[#57534E] max-w-[31rem]">
              {hero.subheadline}
            </p>

            {/* Dual Editorial CTAs */}
            <div className="mt-8 sm:mt-10 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                id="hero-book-cta"
                type="button"
                onClick={() => onOpenBooking?.({})}
                aria-label="Book your nail set appointment"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C1917] text-[#FAF9F6] px-7 py-4 text-[12px] tracking-[0.16em] uppercase font-medium border border-[#1C1917] hover:bg-[#2C2724] hover:border-[#C6A57B]/70 transition-all duration-300 shadow-[0_14px_30px_-14px_rgba(28,25,23,0.5)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 text-[#C6A57B] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                id="hero-lookbook-cta"
                href="#lookbook"
                aria-label="Explore the studio lookbook gallery"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF9F6] text-[#1C1917] px-7 py-4 text-[12px] tracking-[0.16em] uppercase font-medium border border-[#C6A57B]/55 hover:bg-[#F3EEEA] hover:border-[#C6A57B] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                <span>{hero.secondaryCta}</span>
              </a>
            </div>

            {/* Minimal 3-Column Horizontal Trust Strip */}
            <div className="mt-10 sm:mt-12 pt-7 border-t border-[#C6A57B]/30 w-full max-w-xl">
              <div className="grid grid-cols-3 divide-x divide-[#C6A57B]/35">
                {hero.trustPoints.map((point, index) => (
                  <div
                    key={point.label}
                    className={
                      index === 0
                        ? "pr-3 sm:pr-5"
                        : index === 1
                          ? "px-3 sm:px-5"
                          : "pl-3 sm:pl-5"
                    }
                  >
                    <p className="text-[9.5px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#78716C] leading-snug">
                      {point.label}
                    </p>
                    <p className="mt-1 font-serif text-[15px] sm:text-[18px] font-medium text-[#1C1917] leading-snug">
                      {point.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[520px] p-2 sm:p-3 rounded-[28px] bg-[#FAF9F6] border border-[#C6A57B]/35 shadow-[0_28px_70px_-28px_rgba(28,25,23,0.18)]">
              <div className="relative aspect-[3/4] w-full rounded-[20px] overflow-hidden bg-[#F3EEEA]">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="w-full h-full object-cover object-center"
                />

                {/* Whisper-Soft Bottom Scrim for Badge Contrast */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1C1917]/35 via-[#1C1917]/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Floating Glass Handle Badge */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[310px] rounded-2xl bg-[#FAF9F6]/88 backdrop-blur-md border border-[#C6A57B]/40 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(28,25,23,0.22)]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F3EEEA] border border-[#C6A57B]/40 flex items-center justify-center shrink-0">
                      <Sparkles
                        className="w-3.5 h-3.5 text-[#C6A57B]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12.5px] sm:text-[13px] font-medium text-[#1C1917] tracking-wide truncate">
                        {hero.badgeHandle}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#57534E] tracking-wide truncate mt-0.5">
                        {hero.badgeMeta}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
