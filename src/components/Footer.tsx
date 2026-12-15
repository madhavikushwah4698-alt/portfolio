import { MapPin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Coding Profiles', href: '#coding-profiles' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FFFFFF]">
      <div className="editorial-container py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-start pb-8 sm:pb-9 border-b border-[#EAEAEA]">
          {/* Left Identity Column */}
          <div className="md:col-span-4 min-w-0 space-y-2 text-left">
            <p className="type-subsection-title text-[#302B27]">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="type-card-body text-[#625D58] max-w-[46ch]">
              {PORTFOLIO_PROFILE.role}
            </p>
            <p className="type-label inline-flex items-center gap-1.5 text-[#625D58] pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#806B5B] shrink-0" aria-hidden="true" />
              <span>{PORTFOLIO_PROFILE.location}</span>
            </p>
          </div>

          {/* Right Multi-Column Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-8 min-w-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 lg:gap-x-12 gap-y-3 text-[#514A44] justify-items-start"
          >
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="type-nav relative py-0.5 hover:text-[#806B5B] transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#806B5B] hover:after:w-full after:transition-all after:duration-200 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-left">
          <p className="type-label text-[#625D58]">
            © {currentYear} {PORTFOLIO_PROFILE.name}
          </p>

          <p className="type-label text-[#625D58]">
            Designed &amp; Developed with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
