import { motion, useReducedMotion } from 'motion/react';
import { MapPin, Globe } from 'lucide-react';
import { EXPERIENCE_ENTRIES } from '../data/portfolioData';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start text-left">
          {/* Left Column: Heading & Introductory Description */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-3 min-w-0"
          >
            <div className="w-10 h-px bg-[#806B5B] mb-5" aria-hidden="true" />
            <h2
              id="experience-heading"
              className="type-section-title text-[#302B27]"
            >
              Experience
            </h2>
            <p className="type-body mt-3 text-[#625D58] max-w-[42ch]">
              An industry internship and self-directed builds, with the parts I actually owned.
            </p>
          </motion.div>

          {/* Right Column: Experience Entries */}
          <div className="lg:col-span-9 min-w-0 divide-y divide-[#EAEAEA] border-t border-b border-[#EAEAEA]">
            {EXPERIENCE_ENTRIES.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.44,
                        delay: idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                className="group py-8 sm:py-10 px-4 sm:px-6 lg:px-8 rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-start transition-colors duration-200 motion-reduce:transition-none hover:bg-[#FAFAFA]"
              >
                {/* Date & Location Column */}
                <div className="sm:col-span-4 min-w-0 space-y-1.5 pt-1">
                  <p className="type-label tabular-nums text-[#806B5B]">
                    {entry.timeframe}
                  </p>
                  <p className="type-label font-normal text-[#625D58] flex items-center gap-1.5">
                    {idx === 0 ? (
                      <MapPin
                        className="w-3.5 h-3.5 text-[#806B5B] shrink-0 transition-colors duration-200 group-hover:text-[#6D5A4C]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Globe
                        className="w-3.5 h-3.5 text-[#806B5B] shrink-0 transition-colors duration-200 group-hover:text-[#6D5A4C]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{entry.location}</span>
                  </p>
                </div>

                {/* Role Title, Organization, Summary & Responsibilities */}
                <div className="sm:col-span-8 min-w-0 space-y-3.5">
                  <div>
                    <h3 className="type-project-title text-[#302B27]">
                      {entry.role}
                    </h3>
                    <p className="type-body font-medium leading-[1.45] text-[#302B27] mt-1">
                      {entry.organization}
                    </p>
                  </div>

                  <p className="type-body text-[#625D58] max-w-[74ch]">
                    {entry.summary}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="type-card-body text-[#625D58] flex items-start gap-3 max-w-[74ch]"
                      >
                        <span
                          className="mt-[9px] h-[5px] w-[5px] rounded-full bg-[#806B5B] shrink-0 transition-colors duration-200 group-hover:bg-[#6D5A4C]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
