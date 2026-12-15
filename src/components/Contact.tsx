import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface ContactProps {
  onOpenModal?: (payload: ModalPayload) => void;
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Contact({ onOpenModal }: ContactProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const linkedinUrl = PORTFOLIO_PROFILE.links.linkedin;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleUnconfiguredChannel = (
    channel: 'WhatsApp' | 'LinkedIn',
    hint: string,
  ) => {
    if (!onOpenModal) return;
    onOpenModal({
      eyebrow: `Direct Contact · ${channel}`,
      title:
        channel === 'WhatsApp'
          ? 'WhatsApp Chat Unavailable'
          : 'LinkedIn Profile Link',
      description:
        channel === 'WhatsApp'
          ? 'No verified phone number has been added to the portfolio yet. Please reach out using the direct email address or the contact form.'
          : 'No LinkedIn profile URL has been configured yet. Add your LinkedIn profile URL in portfolioData.ts so visitors can open your profile directly.',
      variant: 'notice',
      configHint: hint,
    });
  };

  const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`,
  )}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FFFFFF]"
    >
      <div className="editorial-container">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start lg:items-center text-left"
        >
          {/* Left Column – Contact Information */}
          <div className="lg:col-span-6 min-w-0">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#806B5B]" aria-hidden="true" />
                <span className="type-eyebrow text-[#806B5B]">
                  GET IN TOUCH
                </span>
              </div>

              <h2
                id="contact-heading"
                className="type-section-title text-[#302B27] text-balance"
              >
                Let&apos;s work together
              </h2>

              <p className="type-body text-[#625D58] mt-4 max-w-[54ch]">
                Share a role, a project or an idea — I read every message and reply personally.
              </p>
            </div>

            {/* Thin Subtle Horizontal Divider Below Introduction */}
            <div className="my-7 border-b border-[#EAEAEA]" aria-hidden="true" />

            {/* Prominent Direct Email & Copy Action */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span
                  className="mt-1 w-8 h-8 rounded-lg border border-[#EAEAEA] bg-[#FAF8F5] flex items-center justify-center text-[#806B5B] shrink-0"
                  aria-hidden="true"
                >
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="type-label text-[#625D58]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="mt-0.5 inline-block type-subsection-title text-[#302B27] hover:text-[#806B5B] underline underline-offset-4 decoration-[#EAEAEA] hover:decoration-[#806B5B]/60 transition-colors break-all sm:break-normal"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="type-label min-h-[38px] px-3.5 py-1.5 rounded-md border border-[#806B5B]/55 bg-[#FFFFFF] text-[#302B27] hover:border-[#806B5B] hover:text-[#806B5B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#806B5B]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#806B5B]" aria-hidden="true" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Thin Subtle Horizontal Divider Before Contact Links */}
            <div className="my-7 border-b border-[#EAEAEA]" aria-hidden="true" />

            {/* Understated Contact Options (Email, WhatsApp, LinkedIn Only) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="group inline-flex items-center gap-2 min-h-[36px] type-nav text-[#514A44] hover:text-[#806B5B] transition-colors duration-200 whitespace-nowrap"
              >
                <Mail
                  className="w-4 h-4 text-[#806B5B] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span>Email</span>
              </a>

              <span className="text-[#D5CEC6] select-none" aria-hidden="true">
                ·
              </span>

              <button
                type="button"
                onClick={() =>
                  handleUnconfiguredChannel(
                    'WhatsApp',
                    'Add a verified WhatsApp number in src/data/portfolioData.ts when ready',
                  )
                }
                className="group inline-flex items-center gap-2 min-h-[36px] type-nav text-[#514A44] hover:text-[#806B5B] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <MessageCircle
                  className="w-4 h-4 text-[#806B5B] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </button>

              <span className="text-[#D5CEC6] select-none" aria-hidden="true">
                ·
              </span>

              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 min-h-[36px] type-nav text-[#514A44] hover:text-[#806B5B] transition-colors duration-200 whitespace-nowrap"
                >
                  <span className="text-[#806B5B] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none">
                    <LinkedInIcon />
                  </span>
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    handleUnconfiguredChannel(
                      'LinkedIn',
                      'src/data/portfolioData.ts → PORTFOLIO_PROFILE.links.linkedin',
                    )
                  }
                  className="group inline-flex items-center gap-2 min-h-[36px] type-nav text-[#514A44] hover:text-[#806B5B] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <span className="text-[#806B5B] transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none">
                    <LinkedInIcon />
                  </span>
                  <span>LinkedIn</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column – Contact Form */}
          <div className="lg:col-span-6 min-w-0">
            <div
              aria-live="polite"
              className="bg-[#FDFCFB] border border-[#EAEAEA] rounded-2xl p-6 sm:p-8 lg:p-10 xl:p-12"
            >
              {submitted ? (
                <div className="py-6 space-y-5">
                  <div className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#EAEAEA] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[#806B5B]" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="type-subsection-title text-[#302B27]">
                      Thank you, {name}
                    </h3>
                    <p className="type-body text-[#625D58]">
                      Your message is ready to send via your email client directly to{' '}
                      <span className="font-medium text-[#302B27]">
                        {PORTFOLIO_PROFILE.email}
                      </span>
                      .
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="type-button min-h-[42px] px-5 py-2.5 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] transition-colors duration-200 inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="type-button min-h-[42px] px-4 py-2.5 rounded-md border border-[#806B5B]/60 bg-[#FFFFFF] text-[#302B27] hover:border-[#806B5B] hover:text-[#806B5B] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="type-label block text-[#302B27] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="type-body w-full rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-3 text-[#302B27] placeholder:text-[#625D58]/80 focus:border-[#806B5B] focus:outline-none focus:ring-2 focus:ring-[#806B5B]/15 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="type-label block text-[#302B27] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="type-body w-full rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-3 text-[#302B27] placeholder:text-[#625D58]/80 focus:border-[#806B5B] focus:outline-none focus:ring-2 focus:ring-[#806B5B]/15 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="type-label block text-[#302B27] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role or project"
                      className="type-body w-full rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] px-4 py-3 text-[#302B27] placeholder:text-[#625D58]/80 focus:border-[#806B5B] focus:outline-none focus:ring-2 focus:ring-[#806B5B]/15 transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group type-button w-full min-h-[46px] px-6 py-3 rounded-md bg-[#806B5B] text-[#FFFFFF] hover:bg-[#6D5A4C] transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
