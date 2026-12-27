import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

export default function Navbar({ onOpenBooking }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onOpenBooking?.({});
  };

  return (
    <>
      {/* Subtle Top Preview Banner */}
      <div
        id="preview-concept-banner"
        className="bg-[#F3EEEA] border-b border-[#C6A57B]/35 text-[#57534E]"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 py-2 flex items-center justify-center gap-1.5 sm:gap-2 text-center">
          <Sparkles
            className="w-3 h-3 text-[#C6A57B] shrink-0"
            aria-hidden="true"
          />
          <p className="text-[10.5px] sm:text-xs tracking-[0.04em] sm:tracking-[0.14em] uppercase font-medium whitespace-nowrap">
            <span className="sm:hidden">
              {STUDIO_DATA.previewBanner.shortMobileText}
            </span>
            <span className="hidden sm:inline">
              {STUDIO_DATA.previewBanner.text}
            </span>
          </p>
        </div>
      </div>

      {/* Sticky Glassmorphic Editorial Header */}
      <header
        id="site-navbar"
        className="sticky top-0 z-40 bg-[#FAF9F6]/85 backdrop-blur-md border-b border-[#C6A57B]/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[70px] sm:h-[78px] flex items-center justify-between gap-4">
          {/* Editorial Wordmark */}
          <a
            id="nav-brand-logo"
            href="#top"
            aria-label={`${STUDIO_DATA.brand.name} — Back to top`}
            className="group flex flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] rounded-sm"
          >
            <span className="font-serif text-[20px] sm:text-[23px] font-medium tracking-[0.22em] text-[#1C1917] leading-none transition-colors duration-300 group-hover:text-[#57534E]">
              {STUDIO_DATA.brand.wordmark}
            </span>
            <span className="text-[8.5px] sm:text-[9.5px] tracking-[0.34em] uppercase text-[#78716C] mt-1 leading-none">
              {STUDIO_DATA.brand.wordmarkSubtext}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {STUDIO_DATA.nav.links.map((link) => {
              const slug = link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  id={`nav-link-${slug}`}
                  href={link.href}
                  aria-label={`Jump to ${link.label}`}
                  className="relative py-1 text-[13px] tracking-[0.12em] uppercase text-[#57534E] hover:text-[#1C1917] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C6A57B] hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center">
            <button
              id="nav-book-cta-desktop"
              type="button"
              onClick={handleBookClick}
              aria-label="Book a nail appointment"
              className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] text-[#FAF9F6] px-5 py-2.5 text-[12px] tracking-[0.14em] uppercase font-medium border border-[#1C1917] hover:bg-[#2C2724] hover:border-[#C6A57B]/70 transition-all duration-300 shadow-[0_8px_20px_-10px_rgba(28,25,23,0.45)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
            >
              <span>{STUDIO_DATA.nav.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A57B]" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile 1-Tap Booking CTA + Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="nav-book-cta-mobile"
              type="button"
              onClick={handleBookClick}
              aria-label="Book a set now"
              className="inline-flex items-center justify-center rounded-full bg-[#1C1917] text-[#FAF9F6] px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase font-medium border border-[#1C1917] active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
            >
              {STUDIO_DATA.nav.ctaLabel}
            </button>

            <button
              id="nav-mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C6A57B]/45 bg-[#FAF9F6] text-[#1C1917] hover:bg-[#F3EEEA] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B]"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-[#FAF9F6] border-t border-[#C6A57B]/25 shadow-[0_20px_40px_-20px_rgba(28,25,23,0.18)]"
            >
              <nav
                aria-label="Mobile navigation"
                className="px-5 py-6 flex flex-col"
              >
                <div className="divide-y divide-[#C6A57B]/20 border-b border-[#C6A57B]/20">
                  {STUDIO_DATA.nav.links.map((link) => {
                    const slug = link.href.replace("#", "");
                    return (
                      <a
                        key={link.href}
                        id={`mobile-nav-link-${slug}`}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label={`Jump to ${link.label}`}
                        className="py-3.5 flex items-center justify-between font-serif text-2xl text-[#1C1917] hover:text-[#9E1B24] transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#C6A57B]"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>

                <div className="pt-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-[#78716C]">
                    <span className="tracking-wide">{STUDIO_DATA.brand.handle}</span>
                    <span>{STUDIO_DATA.brand.startingPriceLabel}</span>
                  </div>
                  <button
                    id="mobile-drawer-book-cta"
                    type="button"
                    onClick={handleBookClick}
                    aria-label="Book your nail appointment"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1917] text-[#FAF9F6] py-3.5 px-6 text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#2C2724] transition-colors cursor-pointer"
                  >
                    <span>{STUDIO_DATA.hero.primaryCta}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C6A57B]" aria-hidden="true" />
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
