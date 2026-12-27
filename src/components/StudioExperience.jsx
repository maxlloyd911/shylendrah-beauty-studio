import { motion } from "framer-motion";
import { STUDIO_DATA } from "../data/studioData";

export default function StudioExperience() {
  const { experience } = STUDIO_DATA;

  return (
    <section
      id="the-studio"
      aria-labelledby="studio-experience-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[#FAF9F6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Architectural Framed Studio Canvas */}
          <motion.div
            initial={{ opacity: 0.96, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <figure className="p-2.5 sm:p-3 rounded-[26px] bg-[#FAF9F6] border border-[#C6A57B]/35 shadow-[0_24px_60px_-28px_rgba(28,25,23,0.16)]">
              <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-[18px] overflow-hidden bg-[#F3EEEA]">
                <img
                  src={experience.image}
                  alt={experience.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="pt-3.5 pb-1.5 px-2 flex items-center gap-2.5 text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#78716C]">
                <span
                  className="block w-5 h-px bg-[#C6A57B] shrink-0"
                  aria-hidden="true"
                />
                <span>{experience.caption}</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Editorial Prose + 3 Signature Pillars */}
          <motion.div
            initial={{ opacity: 0.96, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3.5 mb-4">
              <span
                className="block w-9 h-px bg-[#C6A57B]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#78716C] font-medium">
                {experience.eyebrow}
              </span>
            </div>

            <h2
              id="studio-experience-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal tracking-[-0.01em] text-[#1C1917] leading-[1.08]"
            >
              {experience.heading}
            </h2>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.7] text-[#1C1917]/90 font-serif italic">
              {experience.lead}
            </p>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.8] text-[#57534E]">
              {experience.body}
            </p>

            {/* 3 Refined Studio Pillars */}
            <ol className="mt-9 sm:mt-10 divide-y divide-[#C6A57B]/30 border-y border-[#C6A57B]/30">
              {experience.pillars.map((pillar, index) => (
                <li
                  key={pillar.title}
                  className="py-5 sm:py-6 flex items-start gap-4 sm:gap-5"
                >
                  <span
                    className="font-serif italic text-xl sm:text-2xl text-[#C6A57B] leading-none pt-0.5 shrink-0 select-none"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-[22px] sm:text-[24px] font-normal text-[#1C1917] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] sm:text-sm leading-relaxed text-[#57534E]">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
