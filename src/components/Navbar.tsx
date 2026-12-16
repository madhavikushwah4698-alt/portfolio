import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface NavbarProps {
  onOpenModal?: (payload: ModalPayload) => void;
}

const PRIMARY_NAV_LINKS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
];

const SECONDARY_NAV_LINKS = [
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Coding Profiles', href: '#coding-profiles', id: 'coding-profiles' },
];

// Ordered to match actual DOM vertical sequence for accurate scroll-spy tracking
const SCROLL_SECTION_IDS = [
  'top',
  'skills',
  'projects',
  'about',
  'experience',
  'education',
  'certifications',
  'achievements',
  'coding-profiles',
  'contact',
];

const SECONDARY_SECTION_IDS = new Set(SECONDARY_NAV_LINKS.map((item) => item.id));

export function Navbar(_props: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMoreOpen, setDrawerMoreOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerPanelRef = useRef<HTMLElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const handleMoreMouseEnter = () => {
    clearHoverCloseTimer();
    setMoreOpen(true);
  };

  const handleMoreMouseLeave = () => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setMoreOpen(false);
    }, 140);
  };

  useEffect(() => {
    return () => clearHoverCloseTimer();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 12);

      if (scrollY < 48) {
        setActiveId('top');
        return;
      }

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 24) {
        setActiveId('contact');
        return;
      }

      const headerOffset = 128;
      let current = 'top';
      for (const id of SCROLL_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= headerOffset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!moreOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!drawerOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        return;
      }

      if (event.key === 'Tab' && drawerPanelRef.current) {
        const focusable = drawerPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (href: string, targetId?: string) => {
    if (targetId) {
      setActiveId(targetId);
    }

    setMoreOpen(false);

    if (drawerOpen) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      setDrawerOpen(false);
    }

    const scrollToTarget = () => {
      if (href === '#top') {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    };

    window.requestAnimationFrame(scrollToTarget);
  };

  const isSecondaryActive = SECONDARY_SECTION_IDS.has(activeId);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#FFFFFF] border-[#EAEAEA] shadow-[0_6px_22px_-12px_rgba(48,43,39,0.08)]'
            : 'bg-[#FFFFFF]/98 backdrop-blur-xs border-[#EAEAEA]'
        }`}
      >
        <div className="editorial-container h-16 sm:h-[70px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Left: Monogram + Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#top', 'top');
            }}
            className="group inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#806B5B]"
          >
            <span
              className="w-7 h-7 rounded-md bg-[#806B5B] text-[#FFFFFF] font-sans text-[13px] font-semibold flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#6D5A4C]"
              aria-hidden="true"
            >
              {PORTFOLIO_PROFILE.monogram}
            </span>
            <span className="type-nav font-semibold text-[#302B27] group-hover:text-[#806B5B] transition-colors duration-200">
              {PORTFOLIO_PROFILE.brandTitle}
            </span>
          </a>

          {/* Center: Compact Single-Line Navigation + Secondary Dropdown on Desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[#514A44]"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href, item.id);
                  }}
                  className={`type-nav relative py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 hover:text-[#806B5B] ${
                    isActive
                      ? 'text-[#806B5B]'
                      : 'after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#806B5B] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                      }
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#806B5B]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}

            {/* Secondary Sections Dropdown */}
            <div
              ref={dropdownRef}
              onMouseEnter={handleMoreMouseEnter}
              onMouseLeave={handleMoreMouseLeave}
              onBlur={(e) => {
                if (
                  dropdownRef.current &&
                  !dropdownRef.current.contains(e.relatedTarget as Node | null)
                ) {
                  setMoreOpen(false);
                }
              }}
              className="relative"
            >
              <button
                type="button"
                onClick={() => {
                  clearHoverCloseTimer();
                  setMoreOpen((prev) => !prev);
                }}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls="desktop-more-nav-menu"
                className={`type-nav relative py-1.5 inline-flex items-center transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#806B5B] ${
                  isSecondaryActive || moreOpen ? 'text-[#806B5B]' : 'text-[#514A44]'
                }`}
              >
                <span>More</span>
                {isSecondaryActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#806B5B]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <div className="absolute right-0 top-full pt-2.5 z-50">
                    <motion.div
                      id="desktop-more-nav-menu"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="w-48 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA] py-1.5 shadow-[0_14px_34px_-12px_rgba(48,43,39,0.14)]"
                    >
                      {SECONDARY_NAV_LINKS.map((item) => {
                        const isActive = activeId === item.id;
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? 'location' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(item.href, item.id);
                            }}
                            className={`flex items-center justify-between px-4 py-2 type-nav transition-colors duration-150 ${
                              isActive
                                ? 'text-[#806B5B] bg-[#FAFAFA]'
                                : 'text-[#514A44] hover:text-[#806B5B] hover:bg-[#FAFAFA]'
                            }`}
                          >
                            <span>{item.label}</span>
                            {isActive && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#806B5B] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </a>
                        );
                      })}
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right: Contact CTA (Desktop) & Hamburger Menu Trigger (Mobile/Tablet) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              aria-current={activeId === 'contact' ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact', 'contact');
              }}
              className="type-button hidden lg:inline-flex min-h-[38px] px-4 py-2 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] hover:-translate-y-[1px] shadow-[0_2px_10px_-2px_rgba(128,107,91,0.24)] hover:shadow-[0_6px_16px_-4px_rgba(128,107,91,0.34)] transition-all duration-200 items-center whitespace-nowrap shrink-0"
            >
              Contact
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="slide-navigation-drawer"
              className="lg:hidden min-h-[40px] min-w-[40px] p-2 rounded-md text-[#302B27] hover:text-[#806B5B] hover:bg-[#FAFAFA] transition-colors duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only type-button">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Slide-In Navigation Panel (Mobile & Tablet) */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="slide-navigation-drawer"
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#302B27]/25"
            />

            <motion.aside
              ref={drawerPanelRef}
              initial={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.26, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative z-10 w-[83vw] max-w-none sm:w-full sm:max-w-sm bg-white border-l border-[#EAEAEA] h-full max-h-dvh flex flex-col shadow-2xl overflow-hidden"
            >
              <div className="shrink-0 flex items-center justify-end px-6 pt-5 pb-3 sm:px-8">
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="min-h-[44px] min-w-[44px] rounded-md flex items-center justify-center text-[#302B27] hover:text-[#806B5B] hover:bg-[#FAFAFA] transition-colors duration-150"
                  >
                    <X className="w-6 h-6" />
                  </button>
              </div>

              <nav aria-label="Drawer navigation" className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8">
                <div className="flex flex-col">
                  {PRIMARY_NAV_LINKS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.href, item.id);
                        }}
                        className={`flex items-center justify-between min-h-[68px] py-4 border-b border-[#EAEAEA] transition-colors duration-150 ${
                          isActive ? 'text-[#806B5B]' : 'text-[#302B27] hover:text-[#806B5B]'
                        }`}
                      >
                        <span className="type-subsection-title text-[1.125rem]">{item.label}</span>
                      </a>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setDrawerMoreOpen((open) => !open)}
                    aria-expanded={drawerMoreOpen}
                    aria-controls="mobile-more-nav-menu"
                    className="flex w-full items-center justify-between min-h-[68px] py-4 border-b border-[#EAEAEA] text-left text-[#302B27] hover:text-[#806B5B] transition-colors duration-150"
                  >
                    <span className="type-subsection-title text-[1.125rem]">More</span>
                    <ChevronDown className={`w-5 h-5 text-[#8B8B8B] transition-transform duration-200 ${drawerMoreOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {drawerMoreOpen && (
                      <motion.div
                        id="mobile-more-nav-menu"
                        inert={!drawerMoreOpen}
                        initial={prefersReducedMotion ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                        className="overflow-hidden"
                      >
                        {SECONDARY_NAV_LINKS.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            aria-current={activeId === item.id ? 'location' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(item.href, item.id);
                            }}
                            className={`flex items-center min-h-[56px] pl-4 py-3 border-b border-[#EAEAEA] type-nav text-base transition-colors duration-150 ${activeId === item.id ? 'text-[#806B5B]' : 'text-[#514A44] hover:text-[#806B5B]'}`}
                          >
                            {item.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </nav>

              <div className="shrink-0 px-6 pt-5 pb-6 sm:px-8 sm:pb-8">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#contact', 'contact');
                  }}
                  className="type-button w-full min-h-[60px] px-5 py-4 rounded-2xl bg-[#806B59] text-white hover:bg-[#5F4B3D] active:bg-[#5F4B3D] transition-colors duration-200 flex items-center justify-center text-lg"
                >
                  Contact
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
