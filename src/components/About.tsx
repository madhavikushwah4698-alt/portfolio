import { Fragment, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_CONTENT, PORTFOLIO_PROFILE } from '../data/portfolioData';

const ACCENT_KEYWORDS = [
  'B.Tech in Computer Science Engineering',
  'Full Stack Developer',
  'structured backend workflows',
  'user-centered frontend interfaces',
  'vanilla JavaScript',
  'hackathon sprints',
  'Socket.IO',
  'HackerRank',
  'LeetCode',
  'MongoDB',
  'HTML5',
  'CSS3',
] as const;

const ACCENT_KEYWORD_SET = new Set<string>(ACCENT_KEYWORDS);
const ACCENT_KEYWORD_REGEX = new RegExp(
  `(${ACCENT_KEYWORDS.map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
  'g'
);

const ABOUT_STATS = [
  { value: '03', label: 'Projects' },
  { value: '04', label: 'Months Internship' },
  { value: '2027', label: 'Graduation' },
] as const;

function renderHighlightedParagraph(text: string) {
  const parts = text.split(ACCENT_KEYWORD_REGEX);
  return parts.map((part, idx) =>
    ACCENT_KEYWORD_SET.has(part) ? (
      <span key={idx} className="font-medium text-[#806B5B]">
        {part}
      </span>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="editorial-container">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-center text-left"
        >
          {/* Left Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5 min-w-0 flex justify-start">
            <div className="group overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] aspect-[4/5] w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[540px] shadow-[0_14px_34px_-16px_rgba(48,43,39,0.09)] transition-all duration-300 hover:border-[#806B5B]/70 hover:shadow-[0_22px_46px_-18px_rgba(48,43,39,0.14)]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_PROFILE.portraitSrc}
                  alt={PORTFOLIO_PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center p-6">
                  <span className="font-sans text-xl font-semibold text-[#302B27]">
                    {PORTFOLIO_PROFILE.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Editorial Introduction & Subtle Career Metrics */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#806B5B]" aria-hidden="true" />
              <span className="type-eyebrow text-[#806B5B]">
                Profile &amp; Background
              </span>
            </div>

            <h2
              id="about-heading"
              className="type-section-title text-[#302B27]"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4 sm:space-y-5 max-w-[76ch]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`type-body ${
                    index === 0 ? 'text-[#302B27]' : 'text-[#625D58]'
                  }`}
                >
                  {renderHighlightedParagraph(paragraph)}
                </p>
              ))}
            </div>

            {/* Subtle Professional Statistics Row */}
            <dl className="mt-8 pt-7 border-t border-[#EAEAEA] max-w-[76ch] grid grid-cols-1 min-[420px]:grid-cols-3 gap-6 sm:gap-8">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col border-l-0 pl-0 min-[420px]:border-l min-[420px]:border-[#EAEAEA] min-[420px]:pl-5 min-[420px]:first:border-l-0 min-[420px]:first:pl-0"
                >
                  <dt className="order-2 mt-1.5 type-label font-normal text-[#625D58]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-sans text-[28px] sm:text-[32px] lg:text-[36px] font-semibold leading-none tracking-[-0.02em] text-[#302B27] tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
