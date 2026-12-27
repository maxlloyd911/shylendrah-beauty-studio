import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

export default function Footer({ onOpenBooking }) {
  const { brand, footer, nav } = STUDIO_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="bg-[#FAF9F6] border-t border-[#C6A57B]/30 text-[#1C1917]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-18 pb-36 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              id="footer-brand-logo"
              href="#top"
              aria-label={`${brand.name} — Back to top`}
              className="inline-flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] rounded-sm"
            >
              <span className="font-serif text-2xl sm:text-[26px] font-medium tracking-[0.22em] text-[#1C1917] leading-none">
                {brand.wordmark}
              </span>
              <span className="text-[9.5px] tracking-[0.34em] uppercase text-[#78716C] mt-1.5 leading-none">
                {brand.wordmarkSubtext}
              </span>
            </a>

            <p className="mt-4 font-serif italic text-lg text-[#57534E]">
              {brand.tagline}
            </p>

            <div className="mt-5 space-y-2.5 text-sm text-[#57534E]">
              <a
                id="footer-instagram-link"
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${brand.handle} on Instagram`}
                className="inline-flex items-center gap-2 text-[#1C1917] hover:text-[#9E1B24] transition-colors"
              >
                <Instagram
                  className="w-4 h-4 text-[#C6A57B] shrink-0"
                  aria-hidden="true"
                />
                <span className="tracking-wide">{brand.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A57B]" aria-hidden="true" />
              </a>

              <div className="flex items-start gap-2 text-[13.5px] text-[#57534E]">
                <MapPin
                  className="w-4 h-4 text-[#C6A57B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{footer.locationValue}</span>
              </div>
            </div>
          </div>

          {/* Studio Hours Column */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#78716C] font-semibold mb-4">
              Studio Hours
            </h2>
            <dl className="divide-y divide-[#C6A57B]/20 border-y border-[#C6A57B]/20 text-[13.5px]">
              {footer.hours.map((entry) => (
                <div
                  key={entry.days}
                  className="py-2.5 flex items-center justify-between gap-4"
                >
                  <dt className="text-[#1C1917] font-medium">{entry.days}</dt>
                  <dd className="text-[#57534E] text-right">{entry.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#78716C] font-semibold mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {nav.links.map((link) => {
                const slug = link.href.replace("#", "");
                return (
                  <li key={link.href}>
                    <a
                      id={`footer-link-${slug}`}
                      href={link.href}
                      aria-label={`Go to ${link.label}`}
                      className="text-[#57534E] hover:text-[#1C1917] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-1.5">
                <button
                  id="footer-book-cta"
                  type="button"
                  onClick={() => onOpenBooking?.({})}
                  aria-label="Book a nail set"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] underline decoration-[#C6A57B] underline-offset-4 hover:text-[#9E1B24] hover:decoration-[#9E1B24] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A57B] rounded-sm"
                >
                  <span>{nav.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#C6A57B]"
                    aria-hidden="true"
                  />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright + Demo Disclaimer Pill */}
        <div className="mt-12 pt-6 border-t border-[#C6A57B]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>
            &copy; {currentYear} {brand.name}. All rights reserved.
          </p>

          <p
            id="footer-demo-disclaimer"
            className="inline-flex items-center rounded-full bg-[#F3EEEA] border border-[#C6A57B]/35 px-3.5 py-1.5 text-[11px] tracking-[0.1em] uppercase text-[#57534E] font-medium text-center"
          >
            {footer.demoDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
