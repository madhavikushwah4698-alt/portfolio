import { MARQUEE_TECH_LOGOS } from '../data/portfolioData';
import { TechBrandIcon } from './TechBrandIcons';

export function TechLogoMarquee() {
  return (
    <section
      aria-label="Core technologies used"
      className="relative w-full overflow-hidden border-t border-b border-[#EAEAEA] bg-[#FFFFFF] py-5 sm:py-6"
    >
      <div
        className="mx-auto w-full max-w-[1500px] overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        <div className="tech-marquee-track flex flex-nowrap items-center justify-center gap-10 sm:gap-14 lg:gap-[68px] w-max mx-auto px-6">
          {MARQUEE_TECH_LOGOS.map((tech) => (
            <div
              key={tech.iconKey}
              title={tech.name}
              className="shrink-0 flex items-center justify-center opacity-85 hover:opacity-100 hover:scale-110 transition-all duration-200"
            >
              <TechBrandIcon
                iconKey={tech.iconKey}
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 object-contain"
              />
              <span className="sr-only">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
