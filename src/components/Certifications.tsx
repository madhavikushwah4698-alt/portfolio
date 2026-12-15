import { motion, useReducedMotion } from 'motion/react';
import { Award, ArrowUpRight } from 'lucide-react';
import { CERTIFICATION_ENTRIES } from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface CertificationsProps {
  onOpenModal?: (payload: ModalPayload) => void;
}

export function Certifications(_props: CertificationsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="editorial-container">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="text-left"
        >
          <div className="pb-10 sm:pb-12">
            <div className="w-10 h-px bg-[#806B5B] mb-5" aria-hidden="true" />
            <h2
              id="certifications-heading"
              className="type-section-title text-[#302B27]"
            >
              Certifications
            </h2>
            <p className="type-body mt-3 text-[#625D58] max-w-4xl">
              Verified coursework completed alongside project builds to strengthen full-stack fundamentals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 xl:gap-10 items-stretch">
            {CERTIFICATION_ENTRIES.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group h-full bg-[#FFFFFF] border border-[#EAEAEA] rounded-2xl p-6 sm:p-8 lg:p-9 flex flex-col justify-start gap-5 shadow-[0_4px_18px_-6px_rgba(48,43,39,0.05)] hover:-translate-y-0.5 hover:border-[#806B5B] hover:shadow-[0_14px_30px_-12px_rgba(48,43,39,0.09)] transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#EAEAEA] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105 group-hover:border-[#806B5B]">
                    <Award className="w-[18px] h-[18px] text-[#806B5B]" aria-hidden="true" />
                  </div>
                  <span className="type-label tabular-nums text-[#806B5B]">
                    Completed · {entry.year}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <h3 className="type-subsection-title text-[#302B27]">
                      {entry.title}
                    </h3>
                    <p className="type-card-body text-[#625D58]">
                      {entry.issuer}
                    </p>
                  </div>

                  {entry.credentialUrl && (
                    <a
                      href={entry.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-button pt-1 inline-flex items-center gap-1.5 text-[#806B5B] hover:text-[#6D5A4C] transition-colors self-start"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#806B5B]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <p className="type-label mt-6 text-[#625D58]">
            Certificate verification links or copies can be shared on request.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
