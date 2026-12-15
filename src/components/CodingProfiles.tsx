import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CODING_PROFILES, type CodingProfileEntry } from '../data/portfolioData';
import type { ModalPayload } from './InfoModal';

interface CodingProfilesProps {
  onOpenModal: (payload: ModalPayload) => void;
}

function GitHubOctocatLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 fill-[#302B27] transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LeetCodeLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <path
        fill="#302B27"
        d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
      />
    </svg>
  );
}

function HackerRankLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6 fill-[#302B27] transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24s-9.75-4.885-10.395-6c-.641-1.115-.641-10.885 0-12C2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .254-.115.254-.258 0-.094-.049-.176-.123-.221L9.223 4.856c-.106-.106-.28-.106-.385 0L7.266 6.429a.255.255 0 0 0-.078.18c0 .143.113.258.254.258h.701v10.074c0 .143.115.258.258.258h1.304c.143 0 .258-.115.258-.258v-4.104h4.074v4.234h-.701a.257.257 0 0 0-.254.258c0 .094.049.176.123.221l1.572 1.573c.106.106.28.106.385 0l1.572-1.573a.255.255 0 0 0 .078-.18c0-.143-.113-.258-.254-.258h-.701V7.057a.258.258 0 0 0-.258-.258z" />
    </svg>
  );
}

function PlatformLogo({ iconKey }: { iconKey: CodingProfileEntry['iconKey'] }) {
  switch (iconKey) {
    case 'github':
      return <GitHubOctocatLogo />;
    case 'leetcode':
      return <LeetCodeLogo />;
    case 'hackerrank':
      return <HackerRankLogo />;
  }
}

function extractGitHubUsername(url: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('github.com')) return null;
    const segments = parsed.pathname.split('/').filter(Boolean);
    return segments[0] ?? null;
  } catch {
    return null;
  }
}

export function CodingProfiles({ onOpenModal }: CodingProfilesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [liveGithubStats, setLiveGithubStats] = useState<
    { label: string; value: string }[]
  >([]);

  const githubEntry = CODING_PROFILES.find((p) => p.id === 'github');
  const githubUsername = extractGitHubUsername(githubEntry?.url ?? null);

  useEffect(() => {
    if (!githubUsername) return;

    let cancelled = false;
    fetch(`https://api.github.com/users/${encodeURIComponent(githubUsername)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { public_repos?: number; followers?: number } | null) => {
        if (cancelled || !data) return;
        const stats: { label: string; value: string }[] = [];
        if (typeof data.public_repos === 'number') {
          stats.push({
            label: 'Public repositories',
            value: String(data.public_repos),
          });
        }
        if (typeof data.followers === 'number') {
          stats.push({
            label: 'Followers',
            value: String(data.followers),
          });
        }
        setLiveGithubStats(stats);
      })
      .catch(() => {
        // Leave stats empty when live API is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, [githubUsername]);

  const handlePendingProfile = (profile: CodingProfileEntry) => {
    onOpenModal({
      eyebrow: `Coding Profile · ${profile.platform}`,
      title: `${profile.platform} Profile Link`,
      description: `No profile URL has been configured for ${profile.platform} yet. Add your actual ${profile.platform} profile URL in portfolioData.ts so the card links directly to your account in a new tab.`,
      configHint: `src/data/portfolioData.ts → CODING_PROFILES["${profile.id}"].url`,
    });
  };

  return (
    <section
      id="coding-profiles"
      aria-labelledby="coding-profiles-heading"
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
          <div className="pb-10 sm:pb-12">
            <div className="w-10 h-px bg-[#806B5B] mb-5" aria-hidden="true" />
            <h2
              id="coding-profiles-heading"
              className="type-section-title text-[#302B27]"
            >
              Coding Profiles
            </h2>
            <p className="type-body mt-3 text-[#625D58] max-w-4xl">
              The code, the practice and the problems — kept public on purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 xl:gap-10 items-stretch">
            {CODING_PROFILES.map((profile, idx) => {
              const verifiedStats =
                profile.id === 'github' && liveGithubStats.length > 0
                  ? liveGithubStats
                  : profile.stats;

              const cardBody = (
                <>
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#EAEAEA] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:border-[#806B5B]">
                        <PlatformLogo iconKey={profile.iconKey} />
                      </div>
                      <span className="type-label text-[#625D58]">
                        {profile.platform}
                      </span>
                    </div>

                    <div>
                      <h3 className="type-subsection-title text-[#302B27]">
                        {profile.platform}
                      </h3>
                      {profile.handle && (
                        <p className="type-label text-[#625D58] mt-1">
                          {profile.handle}
                        </p>
                      )}
                      <p className="type-card-body text-[#625D58] mt-2.5">
                        {profile.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {verifiedStats.length > 0 && (
                      <div className="border-t border-b border-[#EAEAEA] divide-y divide-[#EAEAEA]">
                        {verifiedStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="py-2.5 flex items-center justify-between gap-4 type-label"
                          >
                            <span className="text-[#625D58]">{stat.label}</span>
                            <span className="font-semibold tabular-nums text-[#302B27]">
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="type-button pt-1 flex items-center justify-between text-[#806B5B] group-hover:text-[#6D5A4C] transition-colors">
                      <span>View Profile</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#806B5B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </>
              );

              const cardClass =
                'group h-full bg-[#FFFFFF] border border-[#EAEAEA] rounded-2xl p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 shadow-[0_4px_18px_-6px_rgba(48,43,39,0.05)] hover:border-[#806B5B] hover:-translate-y-1 hover:shadow-[0_14px_30px_-12px_rgba(48,43,39,0.09)] transition-all duration-200 text-left w-full';

              if (profile.url) {
                return (
                  <motion.a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cardClass}
                  >
                    {cardBody}
                  </motion.a>
                );
              }

              return (
                <motion.button
                  key={profile.id}
                  type="button"
                  onClick={() => handlePendingProfile(profile)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cardClass}
                >
                  {cardBody}
                </motion.button>
              );
            })}
          </div>

          <p className="type-label mt-6 text-[#625D58]">
            Source code for private repositories is shared per project on request.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
