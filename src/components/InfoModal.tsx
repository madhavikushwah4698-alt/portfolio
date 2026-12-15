import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X, ArrowUpRight, Copy, Check, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ModalSlide {
  src: string;
  alt: string;
}

export interface ModalSection {
  label: string;
  content: string;
}

export interface ModalPayload {
  eyebrow: string;
  title: string;
  description: string;
  variant?: 'case-study' | 'lightbox' | 'notice';
  initialSlideIndex?: number;
  sections?: ModalSection[];
  techStack?: string[];
  details?: string[];
  detailsHeading?: string;
  slides?: ModalSlide[] | null;
  configHint?: string;
  externalUrl?: string | null;
  externalLabel?: string;
  secondaryUrl?: string | null;
  secondaryLabel?: string;
  imageSrc?: string | null;
  imageAlt?: string;
}

interface InfoModalProps {
  modal: ModalPayload | null;
  onClose: () => void;
}

export function InfoModal({ modal, onClose }: InfoModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copiedHint, setCopiedHint] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setCopiedHint(false);
    setSlideIndex(modal?.initialSlideIndex ?? 0);
  }, [modal]);

  useEffect(() => {
    if (!modal) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (modal.slides && modal.slides.length > 1) {
        if (event.key === 'ArrowRight') {
          setSlideIndex((prev) => (prev + 1) % modal.slides!.length);
        } else if (event.key === 'ArrowLeft') {
          setSlideIndex((prev) => (prev - 1 + modal.slides!.length) % modal.slides!.length);
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [modal, onClose]);

  const handleCopyHint = async () => {
    if (!modal?.configHint) return;
    try {
      await navigator.clipboard.writeText(modal.configHint);
      setCopiedHint(true);
      setTimeout(() => setCopiedHint(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const slides = modal?.slides && modal.slides.length > 0 ? modal.slides : null;
  const activeSlide = slides ? slides[slideIndex] ?? slides[0] : null;
  const isLightbox = Boolean(modal?.variant === 'lightbox' && slides && activeSlide);
  const isCaseStudy = Boolean(
    !isLightbox &&
      modal &&
      (modal.sections?.length ||
        modal.slides?.length ||
        modal.imageSrc ||
        modal.techStack?.length ||
        modal.details?.length)
  );

  const problemSection = modal?.sections?.find((s) =>
    s.label.toLowerCase().includes('problem')
  );
  const solutionSection = modal?.sections?.find((s) =>
    s.label.toLowerCase().includes('solution')
  );
  const otherSections =
    modal?.sections?.filter(
      (s) => s !== problemSection && s !== solutionSection
    ) ?? [];

  const handlePrevSlide = () => {
    if (!slides) return;
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    if (!slides) return;
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <AnimatePresence>
      {modal && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center ${
            isLightbox
              ? 'p-2 sm:p-5 lg:p-8'
              : isCaseStudy
                ? 'p-0 sm:p-5 md:p-6 lg:p-8'
                : 'p-4 sm:p-6'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className={`fixed inset-0 backdrop-blur-[3px] ${
              isLightbox ? 'bg-[#302B27]/65' : 'bg-[#302B27]/40'
            }`}
          />

          {isLightbox && slides && activeSlide ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full h-full max-w-[1440px] max-h-[94dvh] flex flex-col overflow-hidden bg-[#FFFFFF] rounded-xl sm:rounded-2xl border border-[#EAEAEA] shadow-[0_28px_80px_-20px_rgba(48,43,39,0.28)]"
            >
              {/* Lightbox Header */}
              <header className="shrink-0 bg-[#FFFFFF] border-b border-[#EAEAEA] px-4 sm:px-7 py-3.5 sm:py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="type-eyebrow text-[#806B5B] truncate">
                    {modal.eyebrow}
                  </p>
                  <h3
                    id="modal-title"
                    className="type-project-title text-[#302B27] truncate"
                  >
                    {modal.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {slides.length > 1 && (
                    <span className="hidden sm:inline-block type-label tabular-nums text-[#806B5B]">
                      {String(slideIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                    </span>
                  )}

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close full-screen image viewer"
                    className="type-button p-2 inline-flex items-center gap-1.5 text-[#302B27] hover:text-[#806B5B] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                    <span className="hidden sm:inline">Close</span>
                  </button>
                </div>
              </header>

              {/* Spacious Aspect-Preserving Image Stage */}
              <div className="relative flex-1 min-h-0 bg-[#FAFAFA] flex items-center justify-center p-3 sm:p-6 lg:p-8 overflow-hidden">
                <AnimatePresence initial={false} mode="wait">
                  <motion.img
                    key={activeSlide.src}
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-[0_14px_38px_-14px_rgba(48,43,39,0.18)] select-none"
                  />
                </AnimatePresence>

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous screenshot"
                      className="flex absolute left-2.5 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] sm:min-h-[44px] sm:min-w-[44px] rounded-full bg-[#FFFFFF]/95 text-[#302B27] border border-[#EAEAEA] shadow-md hover:border-[#806B5B] hover:text-[#806B5B] transition-colors items-center justify-center cursor-pointer z-10"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next screenshot"
                      className="flex absolute right-2.5 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] sm:min-h-[44px] sm:min-w-[44px] rounded-full bg-[#FFFFFF]/95 text-[#302B27] border border-[#EAEAEA] shadow-md hover:border-[#806B5B] hover:text-[#806B5B] transition-colors items-center justify-center cursor-pointer z-10"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Footer Bar: Caption */}
              <footer className="shrink-0 bg-[#FFFFFF] border-t border-[#EAEAEA] px-4 sm:px-7 py-3 sm:py-3.5 flex items-center justify-between gap-3">
                <p className="type-card-body text-[#625D58] min-w-0">
                  {activeSlide.alt}
                </p>
              </footer>
            </motion.div>
          ) : isCaseStudy ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full h-[100dvh] sm:h-auto sm:w-[92vw] lg:w-[88vw] max-w-[1200px] sm:max-h-[90vh] flex flex-col overflow-hidden bg-[#FFFFFF] sm:rounded-2xl sm:border sm:border-[#EAEAEA] shadow-[0_24px_70px_-20px_rgba(48,43,39,0.22)]"
            >
              {/* Sticky Modal Header */}
              <header className="shrink-0 bg-[#FFFFFF] border-b border-[#EAEAEA] px-5 sm:px-8 lg:px-10 py-4 sm:py-5 flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <p className="type-eyebrow text-[#806B5B] mb-1">
                    {modal.eyebrow}
                  </p>
                  <h3
                    id="modal-title"
                    className="type-project-title text-[#302B27]"
                  >
                    {modal.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study overlay"
                  className="p-2 flex items-center justify-center text-[#302B27] hover:text-[#806B5B] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </header>

              {/* Spacious Scrollable Case Study Content */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-10 space-y-9 sm:space-y-10">
                {/* Large Aspect-Preserving Screenshot Gallery */}
                {slides && activeSlide ? (
                  <div className="space-y-3.5">
                    <div className="relative w-full aspect-video max-h-[56vh] rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] overflow-hidden">
                      <AnimatePresence initial={false}>
                        <motion.img
                          key={activeSlide.src}
                          src={activeSlide.src}
                          alt={activeSlide.alt}
                          referrerPolicy="no-referrer"
                          decoding="async"
                          initial={prefersReducedMotion ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0 w-full h-full object-contain p-2 sm:p-4"
                        />
                      </AnimatePresence>

                      {slides.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrevSlide}
                            aria-label="Previous screenshot"
                            className="flex absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] sm:min-h-[42px] sm:min-w-[42px] rounded-full bg-[#FFFFFF]/95 text-[#302B27] border border-[#EAEAEA] shadow-sm hover:border-[#806B5B] hover:text-[#806B5B] transition-colors items-center justify-center cursor-pointer z-10"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextSlide}
                            aria-label="Next screenshot"
                            className="flex absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] sm:min-h-[42px] sm:min-w-[42px] rounded-full bg-[#FFFFFF]/95 text-[#302B27] border border-[#EAEAEA] shadow-sm hover:border-[#806B5B] hover:text-[#806B5B] transition-colors items-center justify-center cursor-pointer z-10"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-0.5">
                      <p className="type-card-body text-[#625D58]">
                        {activeSlide.alt}
                      </p>
                    </div>
                  </div>
                ) : (
                  modal.imageSrc && (
                    <div className="w-full aspect-video max-h-[56vh] rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] overflow-hidden">
                      <img
                        src={modal.imageSrc}
                        alt={modal.imageAlt ?? modal.title}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        className="w-full h-full object-contain p-2 sm:p-4"
                      />
                    </div>
                  )
                )}

                {/* 1. Project Overview */}
                <section className="pt-8 border-t border-[#EAEAEA] space-y-2.5">
                  <h4 className="type-label text-[#806B5B]">
                    Project Overview
                  </h4>
                  <p className="type-body text-[#625D58] max-w-[74ch]">
                    {modal.description}
                  </p>
                </section>

                {/* 2. Problem Addressed & 3. Solution & Architecture (+ My Contribution) */}
                {modal.sections && modal.sections.length > 0 && (
                  <div className="pt-8 border-t border-[#EAEAEA] space-y-8">
                    {(problemSection || solutionSection) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {problemSection && (
                          <section className="space-y-2.5">
                            <h4 className="type-label text-[#806B5B]">
                              {problemSection.label}
                            </h4>
                            <p className="type-body text-[#625D58] max-w-[62ch]">
                              {problemSection.content}
                            </p>
                          </section>
                        )}

                        {solutionSection && (
                          <section className="space-y-2.5">
                            <h4 className="type-label text-[#806B5B]">
                              {solutionSection.label}
                            </h4>
                            <p className="type-body text-[#625D58] max-w-[62ch]">
                              {solutionSection.content}
                            </p>
                          </section>
                        )}
                      </div>
                    )}

                    {otherSections.map((section) => (
                      <section
                        key={section.label}
                        className="pt-7 border-t border-[#EAEAEA] space-y-2.5"
                      >
                        <h4 className="type-label text-[#806B5B]">
                          {section.label}
                        </h4>
                        <p className="type-body text-[#625D58] max-w-[74ch]">
                          {section.content}
                        </p>
                      </section>
                    ))}
                  </div>
                )}

                {/* 4. Key Features */}
                {modal.details && modal.details.length > 0 && (
                  <section className="pt-8 border-t border-[#EAEAEA] space-y-4">
                    <h4 className="type-label text-[#806B5B]">
                      Key Features
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3.5">
                      {modal.details.map((item) => (
                        <li
                          key={item}
                          className="type-card-body text-[#302B27] flex items-start gap-3"
                        >
                          <span
                            className="mt-[9px] h-1.5 w-1.5 rounded-full bg-[#806B5B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* 5. Technology Stack */}
                {modal.techStack && modal.techStack.length > 0 && (
                  <section className="pt-8 border-t border-[#EAEAEA] space-y-3.5">
                    <h4 className="type-label text-[#806B5B]">
                      Technology Stack
                    </h4>
                    <ul className="flex flex-wrap items-center gap-2.5">
                      {modal.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="type-tag inline-flex items-center rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-1.5 text-[#302B27]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* 6. Project Links */}
                <section className="pt-8 border-t border-[#EAEAEA] flex flex-wrap items-center justify-between gap-5">
                  <div className="space-y-3">
                    <h4 className="type-label text-[#806B5B]">
                      Project Links
                    </h4>

                    {modal.externalUrl || modal.secondaryUrl ? (
                      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                        {modal.externalUrl && (
                          <a
                            href={modal.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#302B27] hover:text-[#806B5B] border-b border-[#806B5B]/45 hover:border-[#806B5B] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
                          >
                            <span>{modal.externalLabel ?? 'Live Preview'}</span>
                            <ArrowUpRight
                              className="w-4 h-4 text-[#806B5B] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}

                        {modal.secondaryUrl && (
                          <a
                            href={modal.secondaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#302B27] hover:text-[#806B5B] border-b border-[#806B5B]/45 hover:border-[#806B5B] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
                          >
                            <span>{modal.secondaryLabel ?? 'GitHub Repository'}</span>
                            <ArrowUpRight
                              className="w-4 h-4 text-[#806B5B] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="type-card-body text-[#625D58]">
                        Private institutional showcase — source code and live walkthrough links can be shared on request.
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="type-button min-h-[42px] px-5 py-2.5 rounded-md border border-[#806B5B]/70 bg-[#FFFFFF] text-[#302B27] hover:border-[#806B5B] hover:text-[#806B5B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close Case Study
                  </button>
                </section>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-[#FFFFFF] border border-[#EAEAEA] p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-6 border-b border-[#EAEAEA] pb-5">
                <div>
                  <p className="type-label text-[#806B5B] mb-1.5">
                    {modal.eyebrow}
                  </p>
                  <h3
                    id="modal-title"
                    className="type-project-title text-[#302B27]"
                  >
                    {modal.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="min-h-[40px] min-w-[40px] rounded-md flex items-center justify-center text-[#302B27] hover:text-[#806B5B] hover:bg-[#FAFAFA] transition-colors duration-150 shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-6 space-y-5">
                <p className="type-body text-[#625D58]">
                  {modal.description}
                </p>

                {modal.configHint && (
                  <div className="rounded-lg bg-[#FAFAFA] border border-[#EAEAEA] p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="type-label text-[#625D58] mb-1">
                        Configurable field in source data
                      </p>
                      <p className="type-label text-[#302B27] truncate">
                        {modal.configHint}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyHint}
                      className="type-label min-h-[38px] px-3 py-1.5 rounded-md border border-[#806B5B]/70 bg-[#FFFFFF] text-[#302B27] hover:bg-[#806B5B] hover:border-[#806B5B] hover:text-[#FFFFFF] transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedHint ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy path</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-[#EAEAEA]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="type-button min-h-[42px] px-5 py-2.5 rounded-md border border-[#806B5B]/70 bg-[#FFFFFF] text-[#302B27] hover:border-[#806B5B] hover:text-[#806B5B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
