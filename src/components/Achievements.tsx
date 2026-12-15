import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Code2, Rocket, Users } from 'lucide-react';
import { ACHIEVEMENT_ENTRIES, type AchievementEntry } from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface AchievementsProps {
  onOpenModal?: (payload: ModalPayload) => void;
}

function AchievementIcon({ iconKey }: { iconKey: AchievementEntry['iconKey'] }) {
  switch (iconKey) {
    case 'hackathon':
      return <Users className="w-4 h-4 text-[#806B5B]" aria-hidden="true" />;
    case 'projects':
      return <Rocket className="w-4 h-4 text-[#806B5B]" aria-hidden="true" />;
    case 'practice':
      return <Code2 className="w-4 h-4 text-[#806B5B]" aria-hidden="true" />;
    case 'internship':
      return <Briefcase className="w-4 h-4 text-[#806B5B]" aria-hidden="true" />;
  }
}

export function Achievements(_props: AchievementsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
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
          {/* Section Header */}
          <div className="pb-10 sm:pb-12">
            <div className="w-10 h-px bg-[#806B5B] mb-5" aria-hidden="true" />
            <h2
              id="achievements-heading"
              className="type-section-title text-[#302B27]"
            >
              Achievements &amp; Activities
            </h2>
            <p className="type-body mt-3 text-[#625D58] max-w-4xl">
              Distinguishing hackathon participation, completed industry experience, shipped builds, and ongoing practice.
            </p>
          </div>

          {/* Cardless 2-Column Editorial Grid with Top Hairline Rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 xl:gap-x-20 gap-y-0 items-stretch">
            {ACHIEVEMENT_ENTRIES.map((entry, idx) => (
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
                className="group h-full border-t border-[#EAEAEA] pt-7 pb-8 flex items-start gap-4 transition-colors duration-200 hover:border-[#806B5B]"
              >
                <div className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#EAEAEA] flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 group-hover:scale-105 group-hover:border-[#806B5B]">
                  <AchievementIcon iconKey={entry.iconKey} />
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <p className="type-label text-[#806B5B]">
                    {entry.kindLabel}
                  </p>
                  <h3 className="type-subsection-title text-[#302B27]">
                    {entry.title}
                  </h3>
                  <p className="type-card-body text-[#625D58] max-w-[68ch]">
                    {entry.description}
                  </p>
                  <p className="type-label font-normal text-[#625D58] pt-1">
                    {entry.meta}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
