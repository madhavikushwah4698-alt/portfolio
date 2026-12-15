import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ClipboardList,
  Code2,
  Compass,
  Eye,
  FileText,
  Flame,
  GitBranch,
  KeyRound,
  Layers,
  LayoutDashboard,
  LogOut,
  Radio,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Sparkles,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectDemoVideo,
  type ProjectItem,
} from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface ProjectsProps {
  onOpenModal: (payload: ModalPayload) => void;
}

interface BrowserVideoPreviewProps {
  demoVideo: ProjectDemoVideo;
  liveUrl: string | null;
  title: string;
  fallbackImageAlt: string;
  onInspect: () => void;
  variant?: 'browser' | 'smartphone';
}

const DEMO_LOOP_MS = 18400;
const DEMO_USERNAME = 'guest_demo_23172';
const DEMO_EMAIL = 'guest_23172@example.com';

function CrisisConnectMobileDemo({
  isActive,
}: {
  isActive: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !isActive) return;

    let lastTick = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const delta = now - lastTick;
      lastTick = now;
      setElapsedMs((prev) => (prev + delta) % DEMO_LOOP_MS);
    }, 60);

    return () => window.clearInterval(interval);
  }, [isActive, prefersReducedMotion]);

  // Phase calculation across the 18.4s seamless loop
  const t = prefersReducedMotion ? 9200 : elapsedMs;
  const phase: 'login' | 'signup' | 'sos' =
    t < 2200 ? 'login' : t < 8200 ? 'signup' : 'sos';

  const signupLinkHighlight = t >= 1500 && t < 2200;
  const typedUsernameLen =
    t < 2500
      ? 0
      : Math.min(
          DEMO_USERNAME.length,
          Math.floor(((t - 2500) / 1400) * DEMO_USERNAME.length)
        );
  const typedEmailLen =
    t < 4200
      ? 0
      : Math.min(
          DEMO_EMAIL.length,
          Math.floor(((t - 4200) / 1700) * DEMO_EMAIL.length)
        );
  const typedPassLen =
    t < 6100 ? 0 : Math.min(12, Math.floor(((t - 6100) / 1100) * 12));
  const createBtnPressed = t >= 7450 && t < 8200;

  const emailFieldFocused = t >= 4150 && t < 6050;
  const passFieldFocused = t >= 6050 && t < 7450;

  // Smooth scroll translation for the responsive Emergency Guest Interface (zero scrollbars)
  const sosScrollShift =
    t < 10800
      ? 'translateY(0%)'
      : t < 14200
        ? 'translateY(-18%)'
        : 'translateY(-34%)';

  const isFadingOut = t >= 17750;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#0E1015] text-white select-none transition-opacity duration-500 ${
        isFadingOut ? 'opacity-25' : 'opacity-100'
      }`}
    >
      {/* Screen 1 & 2: Full-Viewport Responsive Mobile Auth / Registration */}
      {phase !== 'sos' && (
        <div className="relative h-full w-full overflow-hidden px-5 sm:px-7 pt-12 pb-8 flex flex-col justify-between bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.09)_0%,rgba(14,16,21,0)_52%)]">
          {/* Top Brand & Node Identity */}
          <div className="flex flex-col items-center text-center pt-1">
            <div className="w-12 h-12 rounded-2xl border border-[#EF4444]/30 bg-[#EF4444]/12 flex items-center justify-center mb-3.5 shadow-[0_0_24px_-6px_rgba(239,68,68,0.45)]">
              <Shield className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
            </div>

            <p className="font-sans text-[22px] sm:text-[24px] font-black italic tracking-tight leading-none mb-2.5">
              <span className="text-white">CRISIS</span>
              <span className="text-[#EF4444]">CONNECT</span>
            </p>

            <span className="rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B5BCC9] mb-3">
              {phase === 'login'
                ? 'Secure Authentication Node'
                : 'Guest Registration Node'}
            </span>

            <p className="text-[10.5px] sm:text-[11px] leading-[1.55] uppercase tracking-[0.06em] text-[#8A92A0] max-w-[34ch]">
              Create your account first. Guest signup is supported, or login with staff/admin credentials when available.
            </p>
          </div>

          {/* Center Touch-Friendly Mobile Form */}
          <div className="w-full my-auto py-4 space-y-3.5 sm:space-y-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A8B0BE] mb-1.5">
                Username / Identifier
              </p>
              <div className="h-11 sm:h-12 rounded-xl border border-white/[0.1] bg-[#090A0E] px-3.5 flex items-center text-[13px] font-medium">
                {phase === 'login' ? (
                  <span className="text-[#5B6270]">e.g. admin or john_doe</span>
                ) : typedUsernameLen > 0 ? (
                  <span className="text-white">
                    {DEMO_USERNAME.slice(0, typedUsernameLen)}
                  </span>
                ) : (
                  <span className="text-[#5B6270]">e.g. admin or john_doe</span>
                )}
              </div>
            </div>

            {phase === 'signup' && (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A8B0BE] mb-1.5">
                  Email Address
                </p>
                <div
                  className={`h-11 sm:h-12 rounded-xl border px-3.5 flex items-center text-[13px] font-medium transition-colors duration-200 ${
                    emailFieldFocused
                      ? 'border-[#DC2626] bg-[#090A0E]'
                      : 'border-white/[0.1] bg-[#090A0E]'
                  }`}
                >
                  {typedEmailLen > 0 ? (
                    <span className="text-white">
                      {DEMO_EMAIL.slice(0, typedEmailLen)}
                    </span>
                  ) : (
                    <span className="text-[#5B6270]">you@example.com</span>
                  )}
                </div>
              </div>
            )}

            {phase === 'signup' && (
              <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                <span className="h-9 rounded-lg bg-[#DC2626] flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                  Guest Signup
                </span>
                <span className="h-9 rounded-lg border border-white/15 bg-white/[0.03] flex items-center justify-center text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9CA3AF]">
                  Admin Signup
                </span>
              </div>
            )}

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A8B0BE] mb-1.5">
                Secure Passkey
              </p>
              <div
                className={`h-11 sm:h-12 rounded-xl border px-3.5 flex items-center justify-between text-[13px] transition-colors duration-200 ${
                  passFieldFocused
                    ? 'border-[#DC2626] bg-[#090A0E]'
                    : 'border-white/[0.1] bg-[#090A0E]'
                }`}
              >
                <span className="tracking-[0.2em] text-[#9CA3AF]">
                  {phase === 'login'
                    ? '••••••••'
                    : typedPassLen > 0
                      ? '•'.repeat(typedPassLen)
                      : '••••••••'}
                </span>
                <Eye className="w-4 h-4 text-[#5B6270]" aria-hidden="true" />
              </div>
            </div>

            <div
              className={`pt-1 h-12 rounded-xl bg-[#EB1414] shadow-[0_8px_24px_-4px_rgba(235,20,20,0.55)] flex items-center justify-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.16em] text-white transition-transform duration-150 ${
                createBtnPressed ? 'scale-[0.97] bg-[#C81010]' : 'scale-100'
              }`}
            >
              <KeyRound className="w-4 h-4" aria-hidden="true" />
              <span>
                {phase === 'login' ? 'Login' : 'Create Guest Account'}
              </span>
            </div>

            <p
              className={`pt-1 text-center text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 ${
                signupLinkHighlight ? 'text-white' : 'text-[#8A92A0]'
              }`}
            >
              {phase === 'login'
                ? 'Need an account? Sign up first'
                : 'Already registered? Login here'}
            </p>
          </div>

          {/* Bottom Security Notice Anchored Cleanly at Screen Base */}
          <div className="pt-4 border-t border-white/[0.08] text-center space-y-1.5">
            <p className="text-[9px] leading-[1.5] uppercase tracking-[0.1em] text-[#6B7280]">
              Access to this terminal is restricted to authorized personnel and verified guests only.
            </p>
            <p className="text-[8.5px] uppercase tracking-[0.14em] text-[#4E5461]">
              AES-256 Encrypted · Live Node
            </p>
          </div>
        </div>
      )}

      {/* Screen 3: Responsive Emergency Guest Interface (auto-scrolling without scrollbars) */}
      {phase === 'sos' && (
        <div className="h-full w-full overflow-hidden flex flex-col bg-[#090A0D]">
          {/* Fixed mobile header with safe top inset below camera pill */}
          <div className="relative z-20 shrink-0 px-4 sm:px-5 pt-11 pb-3 border-b border-white/[0.08] bg-[#0B0C10] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-sans text-[15px] sm:text-[16px] font-black italic tracking-tight leading-none">
                <span className="text-white">CRISIS</span>
                <span className="text-[#EF4444]">CONNECT</span>
              </p>
              <p className="text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[#8A92A0] mt-1 truncate">
                Emergency Guest Interface
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-white/10 bg-[#13161D] px-2.5 py-1.5 flex items-center gap-2">
              <div className="text-right leading-none">
                <span className="inline-block rounded bg-[#7F1D1D]/75 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider text-[#FCA5A5]">
                  User
                </span>
                <p className="text-[8px] font-semibold uppercase tracking-wider text-[#B5BCC9] mt-0.5">
                  GUEST_DEMO_23172
                </p>
              </div>
              <LogOut className="w-3.5 h-3.5 text-[#8A92A0]" aria-hidden="true" />
            </div>
          </div>

          {/* Smoothly translating mobile SOS stack — zero scrollbars */}
          <div className="flex-1 min-h-0 overflow-hidden px-4 sm:px-5 pt-4 pb-6">
            <div
              style={{ transform: sosScrollShift }}
              className="space-y-4 pb-8 transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
            >
              {/* Fire Emergency Card */}
              <div className="h-[280px] sm:h-[300px] rounded-2xl border border-[#7F1D1D]/55 bg-[#3B0609] flex flex-col items-center justify-center gap-3 px-4 text-center">
                <Flame className="w-9 h-9 text-[#EF4444]" strokeWidth={2} aria-hidden="true" />
                <p className="text-[15px] sm:text-[16px] font-extrabold uppercase tracking-[0.16em] text-[#EF4444]">
                  Fire Emergency
                </p>
              </div>

              {/* Medical Help Card */}
              <div className="h-[280px] sm:h-[300px] rounded-2xl border border-[#1D4ED8]/45 bg-[#071842] flex flex-col items-center justify-center gap-3 px-4 text-center">
                <Activity className="w-9 h-9 text-[#3B82F6]" strokeWidth={2} aria-hidden="true" />
                <p className="text-[15px] sm:text-[16px] font-extrabold uppercase tracking-[0.16em] text-[#3B82F6]">
                  Medical Help
                </p>
              </div>

              {/* Security Alert Card */}
              <div className="h-[280px] sm:h-[300px] rounded-2xl border border-white/10 bg-[#0D1119] flex flex-col items-center justify-center gap-3 px-4 text-center">
                <ShieldAlert className="w-9 h-9 text-white" strokeWidth={2} aria-hidden="true" />
                <p className="text-[15px] sm:text-[16px] font-extrabold uppercase tracking-[0.16em] text-white">
                  Security Alert
                </p>
              </div>

              {/* Additional Details Card */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#111318] p-4">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8A92A0] mb-2.5">
                  Additional Details (Optional)
                </p>
                <div className="h-20 rounded-xl border border-white/[0.06] bg-[#0A0B0E] p-3 text-[11px] text-[#5B6270]">
                  Type message in your language...
                </div>
              </div>

              <p className="text-center text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6B7280] pt-1">
                Connected to Venue Network: CrisisConnect
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BrowserVideoPreview({
  demoVideo,
  liveUrl,
  title,
  fallbackImageAlt,
  onInspect,
  variant = 'browser',
}: BrowserVideoPreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const isSmartphone = variant === 'smartphone';

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);

          if (!isSmartphone && !videoFailed) {
            const video = videoRef.current;
            if (!video) continue;
            if (entry.isIntersecting) {
              video.muted = true;
              const playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise.catch(() => {
                  // Browser autoplay policy fallback; poster remains visible
                });
              }
            } else {
              video.pause();
            }
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [isSmartphone, videoFailed]);

  const previewBody = (
    <div className="relative w-full aspect-video overflow-hidden rounded-2xl">
      {!videoFailed ? (
        <video
          ref={videoRef}
          poster={demoVideo.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          onError={() => setVideoFailed(true)}
          aria-label={`${title} live website browsing demonstration`}
          className="w-full h-full object-cover object-top block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        >
          {demoVideo.webmSrc && <source src={demoVideo.webmSrc} type="video/webm" />}
          <source src={demoVideo.mp4Src} type="video/mp4" />
        </video>
      ) : (
        <img
          src={demoVideo.posterSrc}
          alt={fallbackImageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      )}
    </div>
  );

  const interactiveScreen = liveUrl ? (
    <a
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} live website`}
      className={
        isSmartphone
          ? 'block w-full h-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]'
          : 'block w-full rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]'
      }
    >
      {isSmartphone ? <CrisisConnectMobileDemo isActive={isInView} /> : previewBody}
    </a>
  ) : (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect ${title} case study`}
      className={
        isSmartphone
          ? 'block w-full h-full overflow-hidden cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]'
          : 'block w-full rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]'
      }
    >
      {isSmartphone ? <CrisisConnectMobileDemo isActive={isInView} /> : previewBody}
    </button>
  );

  if (isSmartphone) {
    return (
      <div
        ref={containerRef}
        className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px] xl:max-w-[475px] mx-auto p-[3px] rounded-[48px] sm:rounded-[56px] bg-gradient-to-b from-[#D4D3D8] via-[#6B6A71] to-[#B7B6BC] shadow-[0_36px_80px_-20px_rgba(30,28,26,0.38),0_14px_30px_-12px_rgba(30,28,26,0.2)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
      >
        {/* Realistic side hardware buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[3.5px] top-[18%] w-[3.5px] h-[24px] rounded-l-[3px] bg-gradient-to-b from-[#D0CFD5] to-[#7B7A80]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[3.5px] top-[24.5%] w-[3.5px] h-[46px] rounded-l-[3px] bg-gradient-to-b from-[#D0CFD5] to-[#7B7A80]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[3.5px] top-[32.5%] w-[3.5px] h-[46px] rounded-l-[3px] bg-gradient-to-b from-[#D0CFD5] to-[#7B7A80]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[3.5px] top-[23%] w-[3.5px] h-[58px] rounded-r-[3px] bg-gradient-to-b from-[#D0CFD5] via-[#919096] to-[#6D6C72]"
        />

        {/* Thin black OLED bezel */}
        <div className="rounded-[45px] sm:rounded-[53px] bg-[#0B0C0E] p-[7px] sm:p-[9px] ring-1 ring-inset ring-white/10">
          {/* Tall full-bleed portrait display matching Reference Image 1 proportions */}
          <div className="relative w-full aspect-[1/2] overflow-hidden rounded-[38px] sm:rounded-[44px] bg-[#0E1015]">
            {/* Floating top earpiece & front camera cutout */}
            <div
              className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-20"
              aria-hidden="true"
            >
              <div className="w-[78px] h-[19px] rounded-full bg-[#020203] border border-white/[0.06] flex items-center justify-end px-2">
                <span className="w-2 h-2 rounded-full bg-[#161923] ring-1 ring-white/10" />
              </div>
            </div>

            {/* Full-bleed autoplaying CrisisConnect interface */}
            <div className="relative z-10 w-full h-full overflow-hidden">
              {interactiveScreen}
            </div>

            {/* Floating bottom gesture indicator */}
            <div
              className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20"
              aria-hidden="true"
            >
              <span className="block w-28 h-[4px] rounded-full bg-white/25" />
            </div>

            {/* Subtle diagonal glass reflection & polished edge sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 rounded-[38px] sm:rounded-[44px] bg-[linear-gradient(132deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0.025)_22%,transparent_46%,rgba(255,255,255,0.015)_80%,rgba(255,255,255,0.06)_100%)] ring-1 ring-inset ring-white/[0.08]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] shadow-[0_16px_38px_-16px_rgba(48,43,39,0.1)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#806B5B]/45 hover:shadow-[0_24px_50px_-16px_rgba(48,43,39,0.16)]"
    >
      {interactiveScreen}
    </div>
  );
}

interface PrestigeCaseStudyProps {
  project: ProjectItem;
  onInspect: () => void;
  onOpenModal: (payload: ModalPayload) => void;
}

type PrestigeNavId =
  | 'overview'
  | 'dashboard'
  | 'features'
  | 'stack'
  | 'architecture'
  | 'development';

interface PrestigeNavItem {
  id: PrestigeNavId;
  label: string;
  step: string;
  startStepIndex: number;
  icon: typeof Compass;
}

const PRESTIGE_NAV_ITEMS: readonly PrestigeNavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    step: '01',
    startStepIndex: 0,
    icon: Compass,
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    step: '02',
    startStepIndex: 1,
    icon: LayoutDashboard,
  },
  {
    id: 'features',
    label: 'Features',
    step: '03',
    startStepIndex: 2,
    icon: Sparkles,
  },
  {
    id: 'stack',
    label: 'Technology Stack',
    step: '04',
    startStepIndex: 3,
    icon: Layers,
  },
  {
    id: 'architecture',
    label: 'Architecture',
    step: '05',
    startStepIndex: 4,
    icon: GitBranch,
  },
  {
    id: 'development',
    label: 'Development',
    step: '06',
    startStepIndex: 5,
    icon: Code2,
  },
];

interface PrestigePresentationStep {
  navId: PrestigeNavId;
  src: string;
  screenLabel: string;
  alt: string;
  popupTitle: string;
  detailSummary: string;
  detailTags: readonly string[];
}

const PRESTIGE_PRESENTATION_STEPS: readonly PrestigePresentationStep[] = [
  {
    navId: 'overview',
    src: '/prestige-slides/01-prestige.png',
    screenLabel: 'Staff Login',
    alt: 'Prestige Institute Access Portal staff and faculty sign-in interface',
    popupTitle: 'Institute Access & Purpose',
    detailSummary:
      'Unified sign-in portal separating faculty access and registrar approval.',
    detailTags: ['Faculty Login', 'Admin Gate', 'Approval Flow'],
  },
  {
    navId: 'dashboard',
    src: '/prestige-slides/05-faculty-dashboard.png',
    screenLabel: 'Faculty Dashboard',
    alt: 'Approved faculty profile and access status dashboard',
    popupTitle: 'Faculty Status Dashboard',
    detailSummary:
      'Verified faculty overview showing profile record and approval status.',
    detailTags: ['Profile Record', 'Approved Badge', 'Portal Access'],
  },
  {
    navId: 'features',
    src: '/prestige-slides/02-faculty-directory.png',
    screenLabel: 'Faculty Directory',
    alt: 'Admin faculty directory upload via Excel and teacher management screen',
    popupTitle: 'Directory & Portal Workflows',
    detailSummary:
      'Excel-backed bulk upload and live faculty directory management.',
    detailTags: ['Excel Upload', 'Faculty CRUD', 'Quick Search'],
  },
  {
    navId: 'stack',
    src: '/prestige-slides/03-timetable-modal.png',
    screenLabel: 'Admin Console',
    alt: 'Admin Console timetable schedule modal for M.Tech Semester 1',
    popupTitle: 'Node.js & MongoDB Tooling',
    detailSummary:
      'Interactive semester timetable builder backed by Express REST APIs.',
    detailTags: ['Node + Express', 'MongoDB', 'Slot Builder'],
  },
  {
    navId: 'architecture',
    src: '/prestige-slides/04-btech-timetable.png',
    screenLabel: 'Timetable View',
    alt: 'Timetable B.Tech Semester 1 Section A view with Excel and student list controls',
    popupTitle: 'Role-Separated Architecture',
    detailSummary:
      'Section-wise weekly grid with student list and Excel export tools.',
    detailTags: ['Section Grid', 'Excel Export', 'Role Controls'],
  },
  {
    navId: 'development',
    src: '/prestige-slides/06-my-schedule.png',
    screenLabel: 'My Schedule',
    alt: 'Faculty Portal My Schedule view with assigned weekly timetable slots',
    popupTitle: 'Timetable & Schedule Build',
    detailSummary:
      'Faculty-scoped weekly timetable highlighting assigned teaching slots.',
    detailTags: ['Weekly Grid', 'Assigned Slots', 'Faculty View'],
  },
  {
    navId: 'development',
    src: '/prestige-slides/07-print-schedule.png',
    screenLabel: 'Print View',
    alt: 'Printable faculty schedule layout showing assigned weekly classes',
    popupTitle: 'Printable Schedule Output',
    detailSummary:
      'Clean print-ready schedule sheet formatted for academic distribution.',
    detailTags: ['Print Layout', 'Clean Grid', 'Quick Export'],
  },
];

const PRESTIGE_AUTOPLAY_MS = 4600;
const PRESTIGE_SLIDE_PCT = 100;
const PRESTIGE_CAROUSEL_SLIDES: readonly PrestigePresentationStep[] = [
  ...PRESTIGE_PRESENTATION_STEPS,
  PRESTIGE_PRESENTATION_STEPS[0],
];

function PrestigeCaseStudy({
  project,
  onInspect,
  onOpenModal,
}: PrestigeCaseStudyProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement | null>(null);
  const justWrappedRef = useRef(false);
  const [isInView, setIsInView] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionSeq, setInteractionSeq] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [instantTrackJump, setInstantTrackJump] = useState(false);
  const [popupVisible, setPopupVisible] = useState(true);
  const [popupMode, setPopupMode] = useState<'menu' | 'detail'>('menu');

  useEffect(() => {
    for (const step of PRESTIGE_PRESENTATION_STEPS) {
      const preload = new Image();
      preload.src = step.src;
      preload.decode?.().catch(() => {
        // Ignore decode errors during pre-warming
      });
    }
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || isPaused) {
      setPopupVisible(true);
      return;
    }

    // Hold timers while the wrap-around clone (index 7 -> 0) completes its silent reset
    if (trackIndex >= PRESTIGE_PRESENTATION_STEPS.length) return;

    const wrapped = justWrappedRef.current;
    justWrappedRef.current = false;

    const timers: number[] = [];

    setPopupMode('menu');
    if (wrapped) {
      setPopupVisible(true);
    } else {
      setPopupVisible(false);
      timers.push(
        window.setTimeout(() => {
          setPopupVisible(true);
        }, 280)
      );
    }

    timers.push(
      window.setTimeout(() => {
        setPopupMode('detail');
      }, 1550)
    );

    timers.push(
      window.setTimeout(() => {
        setPopupVisible(false);
      }, PRESTIGE_AUTOPLAY_MS - 320)
    );

    timers.push(
      window.setTimeout(() => {
        setInstantTrackJump(false);
        setTrackIndex((prev) =>
          prev >= PRESTIGE_PRESENTATION_STEPS.length ? 1 : prev + 1
        );
      }, PRESTIGE_AUTOPLAY_MS)
    );

    return () => {
      for (const timerId of timers) {
        window.clearTimeout(timerId);
      }
    };
  }, [trackIndex, prefersReducedMotion, isInView, isPaused, interactionSeq]);

  const activeStepIndex = trackIndex % PRESTIGE_PRESENTATION_STEPS.length;
  const activeStep =
    PRESTIGE_PRESENTATION_STEPS[activeStepIndex] ??
    PRESTIGE_PRESENTATION_STEPS[0];
  const activeNavItem =
    PRESTIGE_NAV_ITEMS.find((item) => item.id === activeStep.navId) ??
    PRESTIGE_NAV_ITEMS[0];

  const handleSelectNav = (item: PrestigeNavItem) => {
    setInstantTrackJump(false);
    setInteractionSeq((s) => s + 1);
    setTrackIndex(item.startStepIndex);
    setPopupVisible(true);
    setPopupMode('menu');
  };

  const handleTrackAnimationComplete = () => {
    if (trackIndex === PRESTIGE_PRESENTATION_STEPS.length) {
      justWrappedRef.current = true;
      setInstantTrackJump(true);
      setTrackIndex(0);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setInstantTrackJump(false);
        });
      });
    }
  };

  const handleOpenLightbox = () => {
    onOpenModal({
      eyebrow: `SELECTED WORK / 01 · ${project.title}`,
      title: project.title,
      description: project.summary,
      variant: 'lightbox',
      initialSlideIndex: activeStepIndex,
      slides: PRESTIGE_PRESENTATION_STEPS.map(({ src, alt }) => ({ src, alt })),
    });
  };

  const handleUnavailableUrl = (
    linkType: 'Live Website' | 'GitHub',
    field: 'liveUrl' | 'githubUrl'
  ) => {
    onOpenModal({
      eyebrow: `PROJECT 01 / ACADEMIC MANAGEMENT · ${project.title}`,
      title: `${linkType} Link`,
      description:
        linkType === 'Live Website'
          ? 'No public live deployment URL is configured for the Prestige Institute Access Portal yet. You can browse all verified interface walkthrough screens by clicking the main preview, or attach a deployment URL in portfolioData.ts.'
          : 'No public GitHub repository URL is configured for the Prestige Institute Access Portal yet. Add the repository URL in portfolioData.ts or request source code access via the Contact section.',
      configHint: `src/data/portfolioData.ts → PROJECTS["${project.id}"].${field}`,
    });
  };

  return (
    <motion.article
      ref={stageRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
      }
      className="relative overflow-hidden rounded-3xl border border-[#E6E0D6] bg-[#F7F6F2] p-6 sm:p-8 lg:p-11 xl:p-12 shadow-[0_24px_64px_-32px_rgba(41,39,37,0.12)]"
    >
      {/* Interactive Product Showcase: Left Details (~33%) + Oversized Visual & Floating Nav Popup (~67%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(360px,34%)_minmax(0,1fr)] xl:grid-cols-[minmax(420px,33%)_minmax(0,1fr)] gap-8 lg:gap-12 xl:gap-14 items-center">
        {/* Left Column: Editorial Project Details (matching Coffee Shop showcase structure) */}
        <div className="min-w-0">
          <div className="w-10 h-px bg-[#9A8172]/65 mb-4" aria-hidden="true" />

          <p className="type-eyebrow text-[#9A8172] mb-2.5">
            PROJECT 01 / ACADEMIC MANAGEMENT
          </p>

          <h3 className="type-project-title text-[#292725]">
            {project.title}
          </h3>

          <p className="type-body text-[#77736E] mt-4 max-w-[58ch]">
            A full-stack academic management platform designed to simplify institute access, faculty management, and semester-wise timetable scheduling.
          </p>

          {/* Experience Highlights */}
          <div className="mt-6 pt-5 border-t border-[#E6E0D6]">
            <p className="type-label text-[#9A8172] mb-3">
              Experience Highlights
            </p>
            <ul className="space-y-2">
              {[
                'Secure Institute Access',
                'Faculty Management',
                'Semester-wise Timetable Scheduling',
                'Lab and Lecture Scheduling',
                'Printable Faculty Schedules',
              ].map((highlight) => (
                <li
                  key={highlight}
                  className="type-card-body text-[#292725] flex items-center gap-2.5"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#9A8172] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="mt-5 pt-4 border-t border-[#E6E0D6]">
            <p className="type-label text-[#9A8172] mb-2.5">
              Technology Stack
            </p>
            <ul className="flex flex-wrap items-center gap-2">
              {[
                'HTML5',
                'CSS3',
                'JavaScript',
                'Node.js',
                'Express.js',
                'MongoDB',
                'REST APIs',
              ].map((tech) => (
                <li
                  key={tech}
                  className="type-tag inline-flex items-center rounded-md border border-[#E6E0D6] bg-[#FFFFFF]/80 px-3 py-1 text-[#292725]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div className="mt-6 pt-5 border-t border-[#E6E0D6] flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-button min-h-[42px] px-5 py-2 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] hover:-translate-y-[1px] transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-10px_rgba(128,107,91,0.38)]"
              >
                <span>Live Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onInspect}
                className="type-button min-h-[42px] px-5 py-2 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] hover:-translate-y-[1px] transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_20px_-10px_rgba(128,107,91,0.38)]"
              >
                <span>Live Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#292725] hover:text-[#9A8172] border-b border-[#9A8172]/45 hover:border-[#9A8172] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#9A8172] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleUnavailableUrl('GitHub', 'githubUrl')}
                className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#292725] hover:text-[#9A8172] border-b border-[#9A8172]/45 hover:border-[#9A8172] pb-0.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#9A8172] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            )}

            <button
              type="button"
              onClick={onInspect}
              className="type-button inline-flex items-center gap-1.5 text-[#77736E] hover:text-[#292725] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Case Study</span>
            </button>
          </div>
        </div>

        {/* Right Oversized Animated Showcase (~70% width, Zero Gallery Below) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="relative min-w-0 flex flex-col justify-center"
        >
          <div className="relative w-full">
            {/* Full-Width Horizontal Sliding Carousel Stage */}
            <div className="relative w-full aspect-[16/9.4] sm:aspect-[16/9] lg:aspect-[16/8.9] xl:aspect-[16/8.7] overflow-hidden rounded-2xl border border-[#E6E0D6] bg-[#FFFFFF] shadow-[0_24px_56px_-26px_rgba(41,39,37,0.14)]">
              <motion.div
                className="flex w-full h-full will-change-transform"
                animate={{
                  x: `-${trackIndex * PRESTIGE_SLIDE_PCT}%`,
                }}
                transition={
                  instantTrackJump || prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.68,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                onAnimationComplete={handleTrackAnimationComplete}
              >
                {PRESTIGE_CAROUSEL_SLIDES.map((step, idx) => {
                  const isCurrent = idx === trackIndex;
                  return (
                    <div
                      key={`${step.src}-${idx}`}
                      className="shrink-0 w-full h-full"
                    >
                      <button
                        type="button"
                        onClick={handleOpenLightbox}
                        aria-hidden={!isCurrent}
                        tabIndex={isCurrent ? 0 : -1}
                        aria-label={`Open full-screen screenshot viewer for ${project.title}: ${step.screenLabel}`}
                        className="group/preview relative block w-full h-full overflow-hidden bg-[#FFFFFF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A8172]"
                      >
                        <img
                          src={step.src}
                          alt={isCurrent ? step.alt : ''}
                          referrerPolicy="no-referrer"
                          loading="eager"
                          decoding="async"
                          className="w-full h-full object-fill transition-transform duration-500 ease-out group-hover/preview:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover/preview:scale-100"
                        />
                      </button>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Two-Phase Morphing Vertical Popup (Menu List -> Focused Screen Detail Card) */}
            <motion.div
              layout={!prefersReducedMotion}
              initial={false}
              animate={
                popupVisible
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 12, scale: 0.97 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                      y: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                      layout: { type: 'spring', stiffness: 360, damping: 30 },
                    }
              }
              style={{
                pointerEvents: popupVisible ? 'auto' : 'none',
              }}
              className="relative mt-4 md:mt-0 md:absolute md:right-3 md:bottom-3 xl:right-3.5 xl:bottom-3.5 md:w-[172px] lg:w-[184px] xl:w-[196px] md:min-h-[272px] lg:min-h-[292px] xl:min-h-[306px] flex flex-col justify-between z-20 overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#F7F6F2]/95 backdrop-blur-md px-2 py-3 shadow-[0_20px_44px_-14px_rgba(41,39,37,0.22)]"
            >
              {/* Subtle Auto-Advance Progress Line */}
              {!prefersReducedMotion && !isPaused && isInView && (
                <motion.div
                  key={`progress-${activeStepIndex}-${interactionSeq}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: PRESTIGE_AUTOPLAY_MS / 1000,
                    ease: 'linear',
                  }}
                  className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#9A8172]/65"
                  aria-hidden="true"
                />
              )}

              <AnimatePresence mode="wait" initial={false}>
                {popupMode === 'menu' ? (
                  <motion.div
                    key="prestige-popup-menu"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col justify-between flex-1"
                  >
                    <nav aria-label="Prestige Institute Access Portal presentation sections">
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-1.5">
                        {PRESTIGE_NAV_ITEMS.map((item) => {
                          const Icon = item.icon;
                          const isActive = activeStep.navId === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectNav(item)}
                              aria-current={isActive ? 'true' : undefined}
                              className={`group/nav relative flex items-center justify-between gap-1 rounded px-1.5 py-2 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A8172] ${
                                isActive
                                  ? 'text-[#292725]'
                                  : 'text-[#77736E] hover:text-[#292725] hover:bg-[#FFFFFF]/70'
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="prestige-nav-indicator"
                                  transition={
                                    prefersReducedMotion
                                      ? { duration: 0 }
                                      : { type: 'spring', stiffness: 420, damping: 32 }
                                  }
                                  className="absolute inset-0 rounded bg-[#FFFFFF] border border-[#E6E0D6] shadow-[0_4px_14px_-6px_rgba(41,39,37,0.14)]"
                                  aria-hidden="true"
                                />
                              )}

                              <span className="relative z-10 flex items-center gap-1.5 min-w-0">
                                <span
                                  className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 transition-colors duration-150 ${
                                    isActive
                                      ? 'bg-[#F7F6F2] text-[#9A8172] border border-[#E6E0D6]'
                                      : 'bg-transparent text-[#9A8172]/80 group-hover/nav:text-[#9A8172]'
                                  }`}
                                  aria-hidden="true"
                                >
                                  <Icon className="w-2.5 h-2.5" />
                                </span>
                                <span
                                  className={`font-sans text-[10.5px] sm:text-[11px] leading-tight truncate ${
                                    isActive ? 'font-semibold' : 'font-medium'
                                  }`}
                                >
                                  {item.label}
                                </span>
                              </span>

                              <span
                                className={`relative z-10 hidden sm:inline-flex font-sans text-[9px] tabular-nums shrink-0 transition-colors duration-150 ${
                                  isActive
                                    ? 'font-semibold text-[#9A8172]'
                                    : 'text-[#77736E]/65 group-hover/nav:text-[#77736E]'
                                }`}
                              >
                                {item.step}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </nav>

                    <div className="mt-2.5 pt-2.5 border-t border-[#E6E0D6] px-1 flex items-center justify-between gap-1.5">
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-sans text-[10.5px] leading-tight font-semibold text-[#292725] truncate">
                          {activeStep.popupTitle}
                        </p>
                        <p className="font-sans text-[9.5px] leading-tight font-medium text-[#77736E] truncate">
                          {activeStep.screenLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPopupMode('detail')}
                        aria-label="Inspect current screen details"
                        className="shrink-0 w-5 h-5 rounded border border-[#E6E0D6] bg-[#FFFFFF] text-[#77736E] hover:text-[#292725] hover:border-[#9A8172]/50 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`prestige-popup-detail-${activeStep.screenLabel}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col justify-between flex-1 px-1"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 pb-2 border-b border-[#E6E0D6]">
                        <button
                          type="button"
                          onClick={() => setPopupMode('menu')}
                          className="inline-flex items-center gap-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#77736E] hover:text-[#292725] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3 h-3 text-[#9A8172]" aria-hidden="true" />
                          <span>Sections</span>
                        </button>
                        <span className="font-sans text-[9.5px] font-semibold tabular-nums text-[#9A8172]">
                          {activeNavItem.step}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded bg-[#FFFFFF] border border-[#E6E0D6] text-[#9A8172] flex items-center justify-center shrink-0">
                          {(() => {
                            const ActiveIcon = activeNavItem.icon;
                            return <ActiveIcon className="w-3 h-3" aria-hidden="true" />;
                          })()}
                        </span>
                        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9A8172] truncate">
                          {activeNavItem.label}
                        </span>
                      </div>

                      <h4 className="mt-2 font-sans text-[12px] font-semibold leading-snug text-[#292725]">
                        {activeStep.popupTitle}
                      </h4>

                      <p className="mt-1.5 font-sans text-[10.5px] leading-[1.48] text-[#77736E]">
                        {activeStep.detailSummary}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {activeStep.detailTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded border border-[#E6E0D6] bg-[#FFFFFF] px-1.5 py-0.5 font-sans text-[9.5px] font-medium text-[#292725]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#E6E0D6]">
                      <button
                        type="button"
                        onClick={handleOpenLightbox}
                        className="w-full flex items-center justify-between gap-1.5 rounded-md bg-[#806B5B] hover:bg-[#6D5A4C] text-[#FFFFFF] px-2.5 py-1.5 font-sans text-[10.5px] font-semibold transition-colors duration-150 cursor-pointer"
                      >
                        <span className="truncate">{activeStep.screenLabel}</span>
                        <ArrowUpRight className="w-3 h-3 shrink-0 text-[#FFFFFF]/80" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface CrisisConnectShowcaseProps {
  project: ProjectItem;
  onInspect: () => void;
  onOpenModal: (payload: ModalPayload) => void;
}

const CRISIS_TECH_STACK = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Socket.IO',
  'JWT',
];

const CRISIS_FEATURES = [
  {
    label: 'Guest SOS Alerts',
    icon: Siren,
    isAlert: true,
  },
  {
    label: 'Real-time Socket.IO Communication',
    icon: Radio,
    isAlert: false,
  },
  {
    label: 'Role-based Access',
    icon: ShieldCheck,
    isAlert: false,
  },
  {
    label: 'Audit Logging',
    icon: ClipboardList,
    isAlert: false,
  },
] as const;

function CrisisConnectShowcase({
  project,
  onInspect,
  onOpenModal,
}: CrisisConnectShowcaseProps) {
  const handleUnavailableGithub = () => {
    onOpenModal({
      eyebrow: `Project 02 / Real-Time System · CrisisConnect`,
      title: 'GitHub Repository Link',
      description:
        'No public GitHub repository URL is configured for CrisisConnect yet. Add the repository URL in portfolioData.ts or request source code access via the Contact section.',
      configHint: `src/data/portfolioData.ts → PROJECTS["${project.id}"].githubUrl`,
    });
  };

  return (
    <article className="py-2 sm:py-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
        {/* Left: Tall Smartphone Centerpiece Running Original CrisisConnect Demo */}
        <div className="lg:col-span-5 lg:order-1 min-w-0 flex justify-center">
          {project.demoVideo && (
            <BrowserVideoPreview
              variant="smartphone"
              demoVideo={project.demoVideo}
              liveUrl={project.liveUrl}
              title="CrisisConnect"
              fallbackImageAlt={project.imageAlt}
              onInspect={onInspect}
            />
          )}
        </div>

        {/* Right: Balanced Editorial Project Information */}
        <div className="lg:col-span-7 lg:order-2 min-w-0">
          <p className="type-eyebrow text-[#806B5B] mb-2.5">
            Project 02 / Real-Time System
          </p>

          <h3 className="type-project-title text-[#302B27]">
            CrisisConnect
          </h3>

          <p className="type-body mt-4 text-[#625D58] max-w-[66ch]">
            A real-time emergency response platform connecting guests with staff and administrators through instant SOS alerts and Socket.IO communication.
          </p>

          {/* Key Features (clean unboxed list) */}
          <div className="mt-7 pt-6 border-t border-[#EAEAEA]">
            <p className="type-label text-[#806B5B] mb-3.5">
              Key Features
            </p>
            <ul className="space-y-2.5">
              {CRISIS_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li
                    key={feature.label}
                    className="type-card-body flex items-center gap-2.5 text-[#302B27]"
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        feature.isAlert ? 'text-[#B9382C]' : 'text-[#806B5B]'
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{feature.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="mt-6 pt-6 border-t border-[#EAEAEA]">
            <p className="type-label text-[#806B5B] mb-3">
              Technology Stack
            </p>
            <ul className="flex flex-wrap items-center gap-2">
              {CRISIS_TECH_STACK.map((tech) => (
                <li
                  key={tech}
                  className="type-tag inline-flex items-center rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3 py-1 text-[#302B27]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div className="mt-7 pt-6 border-t border-[#EAEAEA] flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-button min-h-[42px] px-5 py-2 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#302B27] hover:text-[#806B5B] border-b border-[#806B5B]/45 hover:border-[#806B5B] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#806B5B] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleUnavailableGithub}
                className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#302B27] hover:text-[#806B5B] border-b border-[#806B5B]/45 hover:border-[#806B5B] pb-0.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#806B5B] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            )}

            <button
              type="button"
              onClick={onInspect}
              className="type-button inline-flex items-center gap-1.5 text-[#625D58] hover:text-[#806B5B] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-[#806B5B]" aria-hidden="true" />
              <span>Case Study</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface CoffeeShopShowcaseProps {
  project: ProjectItem;
  onInspect: () => void;
  onOpenModal: (payload: ModalPayload) => void;
}

const COFFEE_HIGHLIGHTS = [
  'Responsive Website Design',
  'Interactive Product Carousel',
  'Smooth Navigation',
  'Scroll-based Animations',
  'CSS Transitions and Micro-interactions',
];

const COFFEE_TECH_STACK = ['HTML5', 'CSS3', 'JavaScript'];

const COFFEE_GALLERY_ITEMS = [
  {
    src: '/coffee-shop-slides/01-hero.jpg',
    label: 'Hero Showcase',
    alt: 'Nothing Before Coffee hero showcase — Experience the Art of Coffee',
  },
  {
    src: '/coffee-shop-slides/02-menu.jpg',
    label: 'Coffee Menu',
    alt: 'Coffee Menu section featuring Americano and Cappuccino product cards',
  },
  {
    src: '/coffee-shop-slides/03-signature-cold-coffee.jpg',
    label: 'Signature Brew',
    alt: 'Signature cold coffee spotlight section with floating roasted beans',
  },
  {
    src: '/coffee-shop-slides/04-gallery-carousel.jpg',
    label: 'Customer Gallery',
    alt: 'Interactive Our Gallery customer photo carousel with slide controls',
  },
] as const;

const COFFEE_LIVE_URL = 'https://ncb-nu.vercel.app/';
const COFFEE_VIRTUAL_WIDTH = 1440;
const COFFEE_VIRTUAL_HEIGHT = 810;

function prepareLiveCoffeeHtml(rawHtml: string, originBase: string): string {
  const base = originBase.endsWith('/') ? originBase : `${originBase}/`;

  // Rewrite relative asset and stylesheet paths to load directly from the live deployment
  // while leaving #section anchor links local to the srcDoc document.
  let html = rawHtml.replace(
    /\b(src|href)=("|')(?!(?:https?:|data:|mailto:|tel:|\/\/|#))([^"']+)\2/gi,
    (_match, attr: string, quote: string, path: string) => {
      const cleanPath = path.replace(/^\/+/, '');
      return `${attr}=${quote}${base}${cleanPath}${quote}`;
    }
  );

  const previewStyle = `<style>
    html {
      scroll-behavior: auto !important;
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
      overscroll-behavior: none !important;
    }
    html,
    body,
    body * {
      pointer-events: none !important;
      user-select: none !important;
      -webkit-user-select: none !important;
      touch-action: none !important;
    }
    html::-webkit-scrollbar,
    body::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
  </style>`;

  if (/<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, `${previewStyle}</head>`);
  } else {
    html = `${previewStyle}${html}`;
  }

  return html;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getCoffeeWaypoints(win: Window, doc: Document): number[] {
  const maxScroll = Math.max(
    0,
    doc.documentElement.scrollHeight - win.innerHeight
  );
  if (maxScroll <= 20) return [0];

  const getTop = (selector: string, topPadding: number): number | null => {
    const el = doc.querySelector(selector);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const absoluteTop = Math.round(rect.top + win.scrollY - topPadding);
    return Math.min(maxScroll, Math.max(0, absoluteTop));
  };

  const candidates = [
    0,
    getTop('#menu', 12),
    getTop('#about', 20),
    getTop('#gallery', 20),
    maxScroll,
  ].filter((y): y is number => y !== null);

  const stops: number[] = [];
  for (const y of candidates) {
    if (stops.length === 0 || y - stops[stops.length - 1] > 48) {
      stops.push(y);
    }
  }
  if (stops[stops.length - 1] < maxScroll - 48) {
    stops.push(maxScroll);
  }
  return stops;
}

interface CoffeeShopLivePreviewProps {
  liveUrl: string;
  posterSrc: string;
  title: string;
}

function CoffeeShopLivePreview({
  liveUrl,
  posterSrc,
  title,
}: CoffeeShopLivePreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLAnchorElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [scale, setScale] = useState(0.5);
  const [preparedHtml, setPreparedHtml] = useState<string | null>(null);
  const [fetchFailed, setFetchFailed] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const isInViewRef = useRef(true);
  const sameOriginReadyRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const animRef = useRef<{
    mode: 'pause' | 'scroll';
    stopIndex: number;
    phaseStart: number;
    duration: number;
    fromY: number;
    toY: number;
  } | null>(null);

  const syncPlaybackRef = useRef<() => void>(() => {});

  // Measure mockup screen width to scale the 1440x810 desktop website cleanly edge-to-edge
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateScale = () => {
      const width = node.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / COFFEE_VIRTUAL_WIDTH);
      }
    };

    updateScale();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }

    const resizeObserver = new ResizeObserver(() => {
      updateScale();
    });
    resizeObserver.observe(node);
    return () => resizeObserver.disconnect();
  }, []);

  // Fetch live site HTML (CORS-enabled) so the actual website can run natively & scroll smoothly
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    fetch(liveUrl, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((html) => {
        if (cancelled) return;
        setPreparedHtml(prepareLiveCoffeeHtml(html, liveUrl));
      })
      .catch(() => {
        if (cancelled) return;
        setFetchFailed(true);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [liveUrl]);

  useEffect(() => {
    const stopLoop = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      animRef.current = null;
    };

    const syncPlayback = () => {
      const shouldRun =
        !prefersReducedMotion &&
        iframeLoaded &&
        sameOriginReadyRef.current &&
        isInViewRef.current;

      if (!shouldRun) {
        stopLoop();
        return;
      }

      if (rafRef.current !== null) return;

      const iframe = iframeRef.current;
      const win = iframe?.contentWindow;
      const doc = iframe?.contentDocument;
      if (!win || !doc) return;

      const now = performance.now();
      const currentY = win.scrollY;
      const waypoints = getCoffeeWaypoints(win, doc);

      if (waypoints.length <= 1) return;

      if (currentY <= 24) {
        animRef.current = {
          mode: 'pause',
          stopIndex: 0,
          phaseStart: now,
          duration: 1650,
          fromY: currentY,
          toY: 0,
        };
      } else {
        const nextIndex = waypoints.findIndex((y) => y > currentY + 40);
        if (nextIndex !== -1) {
          const targetY = waypoints[nextIndex];
          const distance = Math.abs(targetY - currentY);
          animRef.current = {
            mode: 'scroll',
            stopIndex: nextIndex,
            phaseStart: now,
            duration: Math.min(1750, Math.max(950, distance * 1.45)),
            fromY: currentY,
            toY: targetY,
          };
        } else {
          animRef.current = {
            mode: 'pause',
            stopIndex: waypoints.length - 1,
            phaseStart: now,
            duration: 950,
            fromY: currentY,
            toY: currentY,
          };
        }
      }

      const step = (frameNow: number) => {
        const currentIframe = iframeRef.current;
        const w = currentIframe?.contentWindow;
        const d = currentIframe?.contentDocument;
        const state = animRef.current;

        if (!w || !d || !state) {
          stopLoop();
          return;
        }

        const stops = getCoffeeWaypoints(w, d);
        if (stops.length <= 1) {
          stopLoop();
          return;
        }

        if (state.mode === 'pause') {
          if (frameNow - state.phaseStart >= state.duration) {
            const currentPos = w.scrollY;
            if (state.stopIndex < stops.length - 1) {
              const nextIdx = state.stopIndex + 1;
              const targetY = stops[nextIdx];
              const distance = Math.abs(targetY - currentPos);
              animRef.current = {
                mode: 'scroll',
                stopIndex: nextIdx,
                phaseStart: frameNow,
                duration: Math.min(1750, Math.max(1050, distance * 1.45)),
                fromY: currentPos,
                toY: targetY,
              };
            } else {
              // Smoothly glide back to top and repeat continuously
              animRef.current = {
                mode: 'scroll',
                stopIndex: 0,
                phaseStart: frameNow,
                duration: 1850,
                fromY: currentPos,
                toY: 0,
              };
            }
          }
        } else {
          const progress = Math.min(
            1,
            (frameNow - state.phaseStart) / Math.max(1, state.duration)
          );
          const eased = easeInOutCubic(progress);
          const nextY = state.fromY + (state.toY - state.fromY) * eased;
          w.scrollTo(0, nextY);

          if (progress >= 1) {
            w.scrollTo(0, state.toY);
            animRef.current = {
              mode: 'pause',
              stopIndex: state.stopIndex,
              phaseStart: frameNow,
              duration: state.toY === 0 ? 1800 : 1750,
              fromY: state.toY,
              toY: state.toY,
            };
          }
        }

        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    };

    syncPlaybackRef.current = syncPlayback;
    syncPlayback();

    return () => {
      stopLoop();
    };
  }, [iframeLoaded, prefersReducedMotion]);

  // Keep animation active whenever the preview is visible on screen
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInViewRef.current = entry.isIntersecting;
        syncPlaybackRef.current();
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  const handleIframeLoad = () => {
    setIframeLoaded(true);

    const iframe = iframeRef.current;
    if (!iframe) return;

    try {
      const win = iframe.contentWindow;
      const doc = iframe.contentDocument;
      if (!win || !doc) return;

      sameOriginReadyRef.current = true;
      syncPlaybackRef.current();

      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = window.setTimeout(() => {
        syncPlaybackRef.current();
      }, 350);
    } catch {
      sameOriginReadyRef.current = false;
    }
  };

  return (
    <a
      ref={containerRef}
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} live website in a new tab`}
      className="group/preview relative block w-full aspect-video overflow-hidden rounded-2xl border border-[#E8D8C7] bg-[#DFD8D1] shadow-[0_20px_48px_-20px_rgba(52,37,30,0.28)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#604533]/70 hover:shadow-[0_28px_60px_-18px_rgba(52,37,30,0.36)] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#604533]"
    >
      {/* Initial hero poster stays visible until the live site finishes loading */}
      <img
        src={posterSrc}
        alt={`${title} live preview`}
        decoding="async"
        className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
          iframeLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Clipped 1440x810 desktop website viewport — strictly non-interactive visual demo */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden transition-transform duration-500 ease-out group-hover/preview:scale-[1.012] motion-reduce:transition-none motion-reduce:group-hover/preview:scale-100"
      >
        <div
          style={{
            width: `${COFFEE_VIRTUAL_WIDTH}px`,
            height: `${COFFEE_VIRTUAL_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="pointer-events-none select-none relative overflow-hidden"
        >
          {preparedHtml ? (
            <iframe
              ref={iframeRef}
              srcDoc={preparedHtml}
              title={`${title} live website demonstration`}
              tabIndex={-1}
              aria-hidden="true"
              onLoad={handleIframeLoad}
              sandbox="allow-scripts allow-same-origin"
              className={`pointer-events-none select-none block w-[1440px] h-[810px] border-0 transition-opacity duration-500 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : fetchFailed ? (
            <iframe
              ref={iframeRef}
              src={liveUrl}
              title={`${title} live website demonstration`}
              tabIndex={-1}
              aria-hidden="true"
              onLoad={() => setIframeLoaded(true)}
              className={`pointer-events-none select-none block w-[1440px] h-[810px] border-0 transition-opacity duration-500 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : null}
        </div>
      </div>

      {/* Subtle hover indicator communicating click-to-open */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#34251E]/0 transition-colors duration-300 group-hover/preview:bg-[#34251E]/[0.06]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 type-label inline-flex items-center gap-1.5 rounded-md bg-[#34251E]/90 px-3 py-1.5 font-semibold text-[#F5F0E9] opacity-0 translate-y-1 shadow-[0_8px_20px_-6px_rgba(52,37,30,0.45)] transition-all duration-200 ease-out group-hover/preview:opacity-100 group-hover/preview:translate-y-0"
      >
        <span>Visit Live Website</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
    </a>
  );
}

function CoffeeShopShowcase({
  project,
  onInspect,
  onOpenModal,
}: CoffeeShopShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userSelected, setUserSelected] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || userSelected) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COFFEE_GALLERY_ITEMS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, userSelected]);

  const activeSlide = COFFEE_GALLERY_ITEMS[activeIndex] ?? COFFEE_GALLERY_ITEMS[0];

  const handleSelectSlide = (index: number) => {
    setUserSelected(true);
    setActiveIndex(index);
  };

  const handleUnavailableGithub = () => {
    onOpenModal({
      eyebrow: `PROJECT 03 / BRAND EXPERIENCE · ${project.title}`,
      title: 'GitHub Repository Link',
      description:
        'No public GitHub repository URL is configured for the Coffee Shop Website yet. Add the repository URL in portfolioData.ts or request source code access via the Contact section.',
      configHint: `src/data/portfolioData.ts → PROJECTS["${project.id}"].githubUrl`,
    });
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
      }
      className="rounded-3xl border border-[#E8D8C7] bg-[#F5F0E9] p-6 sm:p-9 lg:p-12 xl:p-14"
    >
      {/* Top Split: Editorial Café Brand Info & Live Auto-Scrolling Website Demonstration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* Left Column: Brand Storytelling, Highlights, Stack & Links */}
        <div className="lg:col-span-5 lg:order-1 min-w-0">
          <div className="w-10 h-px bg-[#604533]/65 mb-4" aria-hidden="true" />

          <p className="type-eyebrow text-[#604533] mb-2.5">
            PROJECT 03 / BRAND EXPERIENCE
          </p>

          <h3 className="type-project-title text-[#34251E]">
            {project.title}
          </h3>

          <p className="type-body text-[#604533] mt-4 max-w-[60ch]">
            A responsive café website experience focused on visual storytelling, product presentation, and smooth user interactions.
          </p>

          {/* Editorial Highlights */}
          <div className="mt-6 pt-5 border-t border-[#E8D8C7]">
            <p className="type-label text-[#604533] mb-3">
              Experience Highlights
            </p>
            <ul className="space-y-2">
              {COFFEE_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="type-card-body text-[#34251E] flex items-center gap-2.5"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#604533] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="mt-5 pt-4 border-t border-[#E8D8C7]">
            <p className="type-label text-[#604533] mb-2.5">
              Technology Stack
            </p>
            <ul className="flex flex-wrap items-center gap-2">
              {COFFEE_TECH_STACK.map((tech) => (
                <li
                  key={tech}
                  className="type-tag inline-flex items-center rounded-md border border-[#E8D8C7] bg-[#FFFFFF]/80 px-3 py-1 text-[#34251E]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div className="mt-6 pt-5 border-t border-[#E8D8C7] flex flex-wrap items-center gap-x-6 gap-y-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-button min-h-[42px] px-5 py-2 rounded-md bg-[#34251E] text-[#F5F0E9] hover:bg-[#604533] hover:-translate-y-[1px] transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-10px_rgba(52,37,30,0.45)]"
              >
                <span>Live Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#34251E] hover:text-[#604533] border-b border-[#604533]/45 hover:border-[#604533] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#604533] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleUnavailableGithub}
                className="group/link type-button inline-flex items-center gap-1.5 font-medium text-[#34251E] hover:text-[#604533] border-b border-[#604533]/45 hover:border-[#604533] pb-0.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#604533] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            )}

            <button
              type="button"
              onClick={onInspect}
              className="type-button inline-flex items-center gap-1.5 text-[#604533] hover:text-[#34251E] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Case Study</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Auto-Scrolling Website Demonstration inside Screen Mockup */}
        <div className="lg:col-span-7 lg:order-2 min-w-0">
          <CoffeeShopLivePreview
            liveUrl={project.liveUrl ?? COFFEE_LIVE_URL}
            posterSrc={
              project.demoVideo?.posterSrc ?? '/videos/coffee-shop-poster.jpg'
            }
            title={project.title}
          />
        </div>
      </div>

      {/* Bottom Row: Small Horizontal Gallery of Genuine Website Screenshots */}
      <div className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-[#E8D8C7]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <p className="type-label text-[#604533]">
            Website Sections Gallery
          </p>
          <p className="type-label text-[#34251E] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(COFFEE_GALLERY_ITEMS.length).padStart(2, '0')} · {activeSlide.label}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {COFFEE_GALLERY_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                aria-label={`Preview ${item.label}`}
                aria-pressed={isActive}
                className={`group/thumb text-left rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#604533] ${
                  isActive
                    ? 'border-[#34251E] bg-[#FFFFFF] shadow-[0_8px_20px_-10px_rgba(52,37,30,0.28)]'
                    : 'border-[#E8D8C7] bg-[#FFFFFF]/70 hover:border-[#604533]'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#F5F0E9]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover/thumb:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/thumb:scale-100"
                  />
                </div>
                <div className="px-3 py-2 flex items-center justify-between gap-2">
                  <span
                    className={`type-label truncate ${
                      isActive ? 'text-[#34251E]' : 'text-[#604533]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`type-label tabular-nums ${
                      isActive ? 'text-[#34251E] font-semibold' : 'text-[#604533]/75'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ onOpenModal }: ProjectsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleInspectProject = (project: ProjectItem) => {
    onOpenModal({
      eyebrow: project.categoryLabel,
      title: project.title,
      description: project.summary,
      sections: [
        { label: 'Problem Addressed', content: project.problem },
        { label: 'Solution & Architecture', content: project.solution },
        { label: 'My Contribution', content: project.contribution },
      ],
      techStack: project.techStack,
      detailsHeading: 'Engineering Decisions & Key Features',
      details: [...project.highlights, ...project.engineeringDecisions],
      slides: project.slides ?? null,
      imageSrc: failedImages[project.id] ? null : project.imageSrc,
      imageAlt: project.imageAlt,
      externalUrl: project.liveUrl,
      externalLabel: 'Open Live Demo',
      secondaryUrl: project.githubUrl,
      secondaryLabel: 'GitHub Repository',
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="editorial-container">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="text-left"
        >
          {/* Section Header */}
          <div className="pb-10 sm:pb-12">
            <div className="w-10 h-px bg-[#806B5B] mb-5" aria-hidden="true" />
            <h2
              id="projects-heading"
              className="type-section-title text-[#302B27]"
            >
              Selected Projects
            </h2>
            <p className="type-body mt-3 text-[#625D58] max-w-4xl">
              Production and academic applications demonstrating architecture, frontend execution, and real user flows.
            </p>
          </div>

          {/* Alternating Two-Column Project Rows */}
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {PROJECTS.map((project, idx) => {
              if (project.id === 'prestige-institute-access-portal') {
                return (
                  <PrestigeCaseStudy
                    key={project.id}
                    project={project}
                    onInspect={() => handleInspectProject(project)}
                    onOpenModal={onOpenModal}
                  />
                );
              }

              if (project.id === 'crisis-connect') {
                return (
                  <CrisisConnectShowcase
                    key={project.id}
                    project={project}
                    onInspect={() => handleInspectProject(project)}
                    onOpenModal={onOpenModal}
                  />
                );
              }

              if (project.id === 'coffee-shop-website') {
                return (
                  <CoffeeShopShowcase
                    key={project.id}
                    project={project}
                    onInspect={() => handleInspectProject(project)}
                    onOpenModal={onOpenModal}
                  />
                );
              }

              const isReversed = idx % 2 === 1;
              const imgBroken = failedImages[project.id];
              const hasSlides = Boolean(project.slides && project.slides.length > 0);
              const isWideFrame = Boolean(
                project.demoVideo || project.preserveScreenshot || hasSlides
              );

              return (
                <motion.article
                  key={project.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center"
                >
                  {/* Borderless Project Preview */}
                  <div
                    className={`${isWideFrame ? 'lg:col-span-7' : 'lg:col-span-6'} ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {project.demoVideo ? (
                      <BrowserVideoPreview
                        demoVideo={project.demoVideo}
                        liveUrl={project.liveUrl}
                        title={project.title}
                        fallbackImageAlt={project.imageAlt}
                        onInspect={() => handleInspectProject(project)}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleInspectProject(project)}
                        className="block w-full text-left overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FFFFFF] shadow-[0_16px_38px_-16px_rgba(48,43,39,0.1)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#806B5B]/45 hover:shadow-[0_24px_50px_-16px_rgba(48,43,39,0.16)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806B5B]"
                        aria-label={`View details for ${project.title}`}
                      >
                        <div className="overflow-hidden rounded-2xl aspect-video">
                          {!imgBroken ? (
                            <img
                              src={project.imageSrc}
                              alt={project.imageAlt}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              decoding="async"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                              }
                              className={
                                project.preserveScreenshot
                                  ? 'w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.015]'
                                  : 'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]'
                              }
                            />
                          ) : (
                            <div className="h-full min-h-[260px] w-full flex items-center justify-center p-8 text-center bg-[#FFFFFF] border border-[#EAEAEA]">
                              <p className="type-subsection-title text-[#302B27]">
                                {project.title}
                              </p>
                            </div>
                          )}
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Editorial Project Copy, Highlights, Stack & Actions */}
                  <div
                    className={`${isWideFrame ? 'lg:col-span-5' : 'lg:col-span-6'} ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    } max-w-2xl`}
                  >
                    <div className="w-10 h-px bg-[#806B5B] mb-4" aria-hidden="true" />

                    <p className="type-label text-[#806B5B] mb-2">
                      {project.categoryLabel}
                    </p>

                    <h3 className="type-project-title text-[#302B27]">
                      {project.title}
                    </h3>

                    <p className="type-body mt-3.5 text-[#625D58]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="type-card-body flex items-start gap-3 text-[#302B27]"
                        >
                          <span
                            className="mt-1.5 w-5 h-5 rounded-full bg-[#FFFFFF] border border-[#EAEAEA] flex items-center justify-center shrink-0 transition-colors group-hover:border-[#806B5B]/60"
                            aria-hidden="true"
                          >
                            <Check className="w-3 h-3 text-[#806B5B]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="type-label mt-5 text-[#625D58]">
                      <span className="text-[#302B27] font-medium">Stack:</span>{' '}
                      {project.techStack.join(' · ')}
                    </p>

                    {/* Action Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="type-button min-h-[42px] px-5 py-2 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] hover:-translate-y-[1px] transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-[0_4px_12px_-4px_rgba(128,107,91,0.26)]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleInspectProject(project)}
                        className={`type-button min-h-[42px] px-5 py-2 rounded-md hover:-translate-y-[1px] transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${
                          project.liveUrl
                            ? 'border border-[#806B5B]/70 bg-[#FFFFFF] text-[#302B27] hover:border-[#806B5B] hover:text-[#806B5B]'
                            : 'bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] shadow-[0_4px_12px_-4px_rgba(128,107,91,0.26)]'
                        }`}
                      >
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        <span>Case Study &amp; Stack</span>
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="type-button min-h-[42px] px-4 py-2 rounded-md border border-[#806B5B]/70 bg-[#FFFFFF] text-[#302B27] hover:border-[#806B5B] hover:text-[#806B5B] hover:-translate-y-[1px] transition-all duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
