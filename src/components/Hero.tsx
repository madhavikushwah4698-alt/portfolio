import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import heroWorkspaceImg from '../assets/images/hero_editorial_workspace_crisp_code_1797071325919.jpg';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface HeroProps {
  onOpenModal?: (payload: ModalPayload) => void;
}

export function Hero({ onOpenModal }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const ease = [0.16, 1, 0.3, 1] as const;

  const resumeUrl = PORTFOLIO_PROFILE.links.resume;

  const handleAnchorScroll = (
    event: MouseEvent<HTMLAnchorElement>,
    selector: string,
  ) => {
    const target = document.querySelector(selector);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleUnavailableResume = () => {
    if (!onOpenModal) return;
    onOpenModal({
      eyebrow: `Curriculum Vitae · ${PORTFOLIO_PROFILE.name}`,
      title: 'Resume / CV Link',
      description:
        'No resume PDF or link has been attached yet. Add your resume file to public/resume.pdf (or any hosted URL) and set PORTFOLIO_PROFILE.links.resume in portfolioData.ts so visitors can view or download it directly.',
      variant: 'notice',
      configHint: 'src/data/portfolioData.ts → PORTFOLIO_PROFILE.links.resume',
    });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#FAF8F5] border-b border-[#EAEAEA] min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-70px)] flex flex-col justify-center pt-10 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Full-Width Art-Directed Editorial Workspace Background */}
      <div
        className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden bg-[#FAF8F5]"
        aria-hidden="true"
      >
        {!imageError ? (
          <motion.img
            src={heroWorkspaceImg}
            alt=""
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            initial={prefersReducedMotion ? false : { scale: 1.025, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.9, ease }
            }
            className="h-full w-full object-cover object-[42%_bottom] sm:object-[center_88%] lg:object-bottom contrast-[1.06] brightness-[1.01] saturate-[0.96]"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(ellipse 80% 60% at 50% 35%, #FFFFFF 0%, #FAF8F5 65%, #F3EEE8 100%)',
            }}
          />
        )}

        {/* Measured Warm Ivory & White Veil for Editorial Clarity & Legibility */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(250,248,245,0.72) 52%, rgba(255,255,255,0.92) 100%)',
          }}
        />
        <div
          className="hidden sm:block absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.46) 0%, rgba(250,248,245,0.22) 44%, rgba(250,248,245,0.04) 86%, rgba(255,255,255,0.88) 100%)',
          }}
        />

        {/* Focused Center Halo Behind Centered Typography */}
        <div
          className="hidden sm:block absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 44% at 50% 42%, rgba(255, 255, 255, 0.68) 0%, rgba(250, 248, 245, 0.32) 56%, rgba(255, 255, 255, 0) 100%)',
          }}
        />
      </div>

      {/* Centered Hero Typography & Actions */}
      <div className="editorial-container relative z-10 my-auto pb-12 sm:pb-20 lg:pb-24">
        <div className="w-full max-w-[1440px] mx-auto text-center flex flex-col items-center">
          {/* Eyebrow Label */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease }
            }
            className="inline-flex items-center gap-3.5 mb-5 sm:mb-6"
          >
            <span className="w-6 sm:w-8 h-px bg-[#806B5B]/60" aria-hidden="true" />
            <span className="type-hero-eyebrow text-[#806B5B]">
              FULL STACK DEVELOPER
            </span>
            <span className="w-6 sm:w-8 h-px bg-[#806B5B]/60" aria-hidden="true" />
          </motion.div>

          {/* Balanced Editorial Display Headline */}
          <motion.h1
            id="hero-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.06, ease }
            }
            className="type-hero-title text-[#302B27] max-w-[1380px]"
          >
            Building meaningful digital
            <br className="hidden lg:inline" /> experiences through{' '}
            <span className="text-[#806B5B]">
              code and creativity
            </span>
          </motion.h1>

          {/* Concise Supporting Copy */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.55, delay: 0.12, ease }
            }
            className="type-hero-subtitle mt-6 sm:mt-7 text-[#5C554F] max-w-[660px]"
          >
            B.Tech CSE student passionate about full-stack development,
            problem-solving, and building impactful web applications.
          </motion.p>

          {/* Dual CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.18, ease }
            }
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto max-w-[280px] sm:max-w-none"
          >
            <a
              href="#projects"
              onClick={(e) => handleAnchorScroll(e, '#projects')}
              className="group type-button min-h-[46px] px-6 py-3 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] transition-colors duration-200 inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 shadow-[0_2px_10px_-3px_rgba(128,107,91,0.32)]"
            >
              <span>Explore Projects</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </a>

            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group type-button min-h-[46px] px-6 py-3 rounded-md border border-[#806B5B]/60 bg-transparent text-[#302B27] hover:border-[#806B5B] hover:bg-[#806B5B]/[0.06] hover:text-[#806B5B] transition-colors duration-200 inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0"
              >
                <FileText
                  className="w-4 h-4 shrink-0 text-[#806B5B] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span>Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleUnavailableResume}
                className="group type-button min-h-[46px] px-6 py-3 rounded-md border border-[#806B5B]/60 bg-transparent text-[#302B27] hover:border-[#806B5B] hover:bg-[#806B5B]/[0.06] hover:text-[#806B5B] transition-colors duration-200 inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText
                  className="w-4 h-4 shrink-0 text-[#806B5B] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span>Resume</span>
              </button>
            )}
          </motion.div>
        </div>
      </div>

    </section>
  );
}
