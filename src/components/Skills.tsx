import { motion, useReducedMotion } from 'motion/react';
import {
  Keyboard,
  Palette,
  Settings,
  Database,
  Briefcase,
  Cpu,
  ChevronRight,
} from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';
import { TechBrandIcon } from './TechBrandIcons';

function CategoryIcon({ iconKey }: { iconKey: SkillGroup['iconKey'] }) {
  const iconClass = 'w-[20px] h-[20px] text-[#6E5C4C] shrink-0';
  switch (iconKey) {
    case 'languages':
      return <Keyboard className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'frontend':
      return <Palette className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'backend':
      return <Settings className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'tools':
      return <Briefcase className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'concepts':
      return <Cpu className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

function getTechGridClass(count: number, isWide: boolean): string {
  if (isWide) {
    return 'grid grid-cols-2 sm:grid-cols-4 gap-x-5 sm:gap-x-8 gap-y-5 items-start';
  }
  if (count === 4) {
    return 'grid grid-cols-2 sm:grid-cols-4 gap-x-3 sm:gap-x-3 gap-y-5 items-start';
  }
  if (count === 3) {
    return 'grid grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-5 items-start';
  }
  if (count === 2) {
    return 'grid grid-cols-2 gap-x-6 gap-y-5 items-start max-w-[260px] mx-auto';
  }
  return 'flex justify-center items-start';
}

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-24 lg:py-28 border-b border-[#E7DDD0] bg-[#FAF6EE]"
    >
      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,33fr)_minmax(0,67fr)] gap-12 lg:gap-10 xl:gap-14 items-start">
          {/* LEFT COLUMN (~33%): Editorial Heading, Existing Description & Handwritten Tagline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
            className="text-left lg:sticky lg:top-28 lg:pt-6 xl:pt-8"
          >
            <div className="w-10 h-px bg-[#9C8672] mb-5" aria-hidden="true" />

            {/* Large Two-Line Heading */}
            <h2
              id="skills-heading"
              className="type-skills-title text-[#2B2622]"
            >
              <span>Tools </span>
              <span className="font-normal text-[#8B735C]">&amp;</span>
              <span className="block">Technologies</span>
            </h2>

            {/* Existing Section Description */}
            <p className="type-body text-[#5B524A] mt-6 max-w-[33ch]">
              Technologies and engineering fundamentals applied directly across real builds.
            </p>

            {/* Tagline (DM Sans) */}
            <p className="type-skills-tagline text-[#8B735C] mt-5">
              Code. Build. Innovate.
            </p>
          </motion.div>

          {/* RIGHT COLUMN (~67%): Two-Column Card Grid + Wide Bottom Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {SKILL_GROUPS.map((group, idx) => {
              const isWidePanel = idx >= 4;

              return (
                <motion.article
                  key={group.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.4,
                          delay: idx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                  className={`flex flex-col rounded-[18px] border border-[#E6DAC8] bg-[#FDFBF7] px-5 py-6 xl:px-6 xl:py-7 shadow-[0_6px_22px_-8px_rgba(62,48,34,0.08)] hover:border-[#CBB8A1] hover:shadow-[0_10px_26px_-10px_rgba(62,48,34,0.12)] transition-all duration-200 motion-reduce:transition-none ${
                    isWidePanel ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-3 pb-6">
                    <div className="flex items-center gap-3 min-w-0">
                      <CategoryIcon iconKey={group.iconKey} />
                      <h3 className="type-subsection-title text-[#2B2622]">
                        {group.category}
                      </h3>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-[#7D6C5C] shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Recognizable Technology Logos with Names Underneath */}
                  <ul className={getTechGridClass(group.technologies.length, isWidePanel)}>
                    {group.technologies.map((tech) => (
                      <li
                        key={`${group.id}-${tech.name}`}
                        className="group/tech flex flex-col items-center text-center gap-2.5 min-w-0"
                      >
                        <div className="w-12 h-12 sm:w-[52px] sm:h-[52px] flex items-center justify-center transition-transform duration-200 motion-reduce:transition-none group-hover/tech:-translate-y-0.5">
                          <TechBrandIcon
                            iconKey={tech.iconKey}
                            className="w-10 h-10 sm:w-11 sm:h-11"
                          />
                        </div>
                        <span className="type-tech-name text-[#302B27] max-w-[14ch] text-balance">
                          {tech.name}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Preserved Skill Description & Applied In Metadata */}
                  <div className="mt-auto pt-5">
                    <div className="border-t border-[#EFE5D6] pt-4 space-y-2">
                      <p className="type-card-body text-[#5B524A]">
                        {group.description}
                      </p>
                      <p className="type-label font-normal text-[#6E6359]">
                        <span className="font-medium text-[#302B27]">Applied in:</span>{' '}
                        <span>{group.appliedIn}</span>
                      </p>
                    </div>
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
