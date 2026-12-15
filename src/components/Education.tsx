import { motion, useReducedMotion } from 'motion/react';
import { EDUCATION_ENTRIES } from '../data/portfolioData';

function AcademicIllustration() {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="hidden sm:block w-[96px] lg:w-[112px] h-auto shrink-0 text-[#806B5B]/30 select-none pointer-events-none"
    >
      {/* Graduation Cap (Mortarboard) */}
      <path
        d="M60 12L16 30L60 48L104 30L60 12Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 37.5V52.5C32 57.5 44.5 63 60 63C75.5 63 88 57.5 88 52.5V37.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tassel */}
      <path
        d="M96 33.5V51.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="96" cy="54" r="2.2" stroke="currentColor" strokeWidth="1.25" />

      {/* Rolled Diploma Scroll */}
      <path
        d="M30 71H84C87.3137 71 90 73.6863 90 77C90 80.3137 87.3137 83 84 83H30"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="30"
        cy="77"
        rx="4"
        ry="6"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Diploma Ribbon Tie */}
      <path
        d="M58 70.5V83.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M55.5 83L53.5 87M60.5 83L62.5 87"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="editorial-container text-left">
        {/* Top Full-Width Header Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex items-end justify-between gap-8"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#806B5B]" aria-hidden="true" />
              <span className="type-eyebrow text-[#806B5B]">
                Academic Journey
              </span>
            </div>

            <h2
              id="education-heading"
              className="type-section-title text-[#302B27]"
            >
              Education
            </h2>

            <p className="type-body mt-3 text-[#625D58] max-w-4xl">
              Formal computer science study, backed by steady self-directed practice.
            </p>
          </div>

          <AcademicIllustration />
        </motion.div>

        {/* Subtle Thin Horizontal Divider Below Header */}
        <div
          className="mt-8 sm:mt-10 border-b border-[#EAEAEA]"
          aria-hidden="true"
        />

        {/* Two-Column Vertical Editorial Timeline */}
        <div className="pt-10 sm:pt-12">
          <div className="relative space-y-10 sm:space-y-12">
            {/* Single Continuous Vertical Taupe Timeline Line */}
            {EDUCATION_ENTRIES.length > 1 && (
              <motion.span
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
                }
                style={{ originY: 0 }}
                className="absolute left-[10.5px] top-[14px] bottom-0 w-px bg-[#806B5B]/35"
                aria-hidden="true"
              />
            )}

            {EDUCATION_ENTRIES.map((item, idx) => {
              const isOngoing = idx === 0;
              const isLast = idx === EDUCATION_ENTRIES.length - 1;

              return (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.5,
                          delay: idx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                  className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 lg:gap-14 items-start"
                >
                  {/* Terminate continuous vertical line cleanly at the center of the final node */}
                  {isLast && EDUCATION_ENTRIES.length > 1 && (
                    <span
                      className="absolute left-[7px] top-[14px] -bottom-6 w-[8px] bg-[#FFFFFF]"
                      aria-hidden="true"
                    />
                  )}

                  {/* Left Column: Timeline Node + Academic Duration & Metadata */}
                  <div className="md:col-span-4 lg:col-span-3 min-w-0 relative pl-9 sm:pl-11">
                    {isOngoing ? (
                      <motion.span
                        initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.38,
                                delay: idx * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                              }
                        }
                        className="z-10 absolute left-0 top-[3px] w-[22px] h-[22px] rounded-full border border-[#806B5B] bg-[#FAF8F5] ring-4 ring-[#806B5B]/10 flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none"
                        aria-hidden="true"
                      >
                        <span className="w-[8px] h-[8px] rounded-full bg-[#806B5B]" />
                      </motion.span>
                    ) : (
                      <motion.span
                        initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.38,
                                delay: idx * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                              }
                        }
                        className="z-10 absolute left-[2px] top-[5px] w-[18px] h-[18px] rounded-full border border-[#806B5B]/55 bg-[#FFFFFF] flex items-center justify-center transition-colors duration-200 motion-reduce:transition-none group-hover:border-[#806B5B]"
                        aria-hidden="true"
                      >
                        <span className="w-[6px] h-[6px] rounded-full bg-[#806B5B]/75 transition-colors duration-200 group-hover:bg-[#806B5B]" />
                      </motion.span>
                    )}

                    <div className="space-y-1 pt-0.5">
                      <p className="type-label tabular-nums text-[#806B5B]">
                        {item.timeframe}
                      </p>

                      {item.expectedGraduation && (
                        <p className="type-label font-normal tabular-nums text-[#625D58]">
                          {item.expectedGraduation}
                        </p>
                      )}

                      {item.metric && (
                        <p className="type-label tabular-nums text-[#302B27] pt-0.5">
                          {item.metric}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Prominent Degree Title, Institution & Warm-Grey Summary */}
                  <div
                    className={`md:col-span-8 lg:col-span-9 min-w-0 pl-9 sm:pl-11 md:pl-0 ${
                      !isLast ? 'pb-10 sm:pb-12 border-b border-[#EAEAEA]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h3 className="type-project-title text-[#302B27]">
                        {item.degree}
                      </h3>

                      {isOngoing && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#806B5B]/30 bg-[#FAF8F5] px-2.5 py-0.5 type-label text-[#806B5B] whitespace-nowrap shrink-0">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#806B5B]"
                            aria-hidden="true"
                          />
                          <span>In Progress</span>
                        </span>
                      )}
                    </div>

                    <p className="type-body font-medium leading-[1.48] mt-1.5 text-[#4E4843]">
                      {item.institution}
                    </p>

                    <p className="type-card-body mt-3 text-[#625D58] max-w-[76ch]">
                      {item.summary}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
