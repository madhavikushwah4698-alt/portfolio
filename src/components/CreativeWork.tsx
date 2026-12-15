import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CREATIVE_WORK_CONTENT,
  CREATIVE_WORK_ITEMS,
  type CreativeWorkAspect,
  type CreativeWorkItem,
} from '../data/creativeWorkData';
import type { ModalPayload } from './InfoModal';

interface CreativeWorkProps {
  onOpenModal?: (payload: ModalPayload) => void;
}

const ASPECT_CLASS_MAP: Record<CreativeWorkAspect, string> = {
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/9]',
};

interface CreativeDesignFigureProps {
  item: CreativeWorkItem;
  index: number;
  onInspect: (index: number) => void;
  prefersReducedMotion: boolean | null;
}

function CreativeDesignFigure({
  item,
  index,
  onInspect,
  prefersReducedMotion,
}: CreativeDesignFigureProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }
      }
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onInspect(index)}
        aria-label={`Inspect ${item.title} (${item.category}${item.isSamplePlaceholder ? ', sample preview' : ''})`}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#806B5B]"
      >
        <div
          className={`relative w-full ${ASPECT_CLASS_MAP[item.aspect]} overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FFFFFF] transition-colors duration-300 ease-out group-hover:border-[#806B5B]/55`}
        >
          {!imageError ? (
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#FAF8F5]">
              <p className="type-eyebrow tracking-[0.12em] text-[#806B5B]">
                {item.category}
              </p>
              <p className="mt-2 type-subsection-title text-[#302B27]">
                {item.title}
              </p>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#302B27]/0 transition-colors duration-300 group-hover:bg-[#302B27]/[0.03]"
          />
        </div>

        <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 px-0.5">
          <div className="min-w-0">
            <h3 className="type-subsection-title text-[#302B27] transition-colors duration-200 group-hover:text-[#806B5B] truncate">
              {item.title}
            </h3>
            <p className="mt-0.5 type-label font-normal text-[#625D58] truncate">
              <span>{item.category}</span>
              {item.isSamplePlaceholder && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>Sample Preview</span>
                </>
              )}
            </p>
          </div>

          <span className="inline-flex items-center gap-1 shrink-0 type-label tabular-nums text-[#806B5B] transition-transform duration-200 group-hover:translate-x-0.5">
            <span>{item.index}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 opacity-0 -translate-x-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
              aria-hidden="true"
            />
          </span>
        </figcaption>
      </button>
    </motion.figure>
  );
}

export function CreativeWork({ onOpenModal }: CreativeWorkProps) {
  const prefersReducedMotion = useReducedMotion();

  const [posterItem, socialItem, editorialItem, coverItem] =
    CREATIVE_WORK_ITEMS;

  const handleOpenPreview = (initialIndex: number) => {
    if (!onOpenModal) return;

    const selected =
      CREATIVE_WORK_ITEMS[initialIndex] ?? CREATIVE_WORK_ITEMS[0];

    onOpenModal({
      eyebrow: `${CREATIVE_WORK_CONTENT.eyebrow} · ${
        selected.isSamplePlaceholder ? 'Sample Preview' : selected.category
      }`,
      title: CREATIVE_WORK_CONTENT.heading,
      description: CREATIVE_WORK_CONTENT.introduction,
      variant: 'lightbox',
      initialSlideIndex: initialIndex,
      slides: CREATIVE_WORK_ITEMS.map((item) => ({
        src: item.imageSrc,
        alt: `${item.title} — ${item.category}${
          item.isSamplePlaceholder ? ' (Temporary sample preview)' : ''
        }`,
      })),
    });
  };

  return (
    <section
      id="creative-work"
      aria-labelledby="creative-work-heading"
      className="py-20 sm:py-24 lg:py-28 border-b border-[#EAEAEA] bg-[#FAF8F5]"
    >
      <div className="editorial-container">
        {/* Editorial Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
          }
          className="pb-10 sm:pb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 text-left"
        >
          <div className="max-w-4xl">
            <div className="w-10 h-px bg-[#806B5B] mb-5" aria-hidden="true" />

            <h2
              id="creative-work-heading"
              className="type-section-title text-[#302B27]"
            >
              {CREATIVE_WORK_CONTENT.heading}
            </h2>

            <p className="type-body mt-3 text-[#625D58] max-w-[70ch]">
              {CREATIVE_WORK_CONTENT.introduction}
            </p>
          </div>

          <p className="type-label font-normal text-[#625D58] lg:text-right shrink-0">
            {CREATIVE_WORK_CONTENT.sampleNote}
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Gallery: Tall Portrait Anchor + Varied Aspect Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Tall 3:4 Typography Poster */}
          {posterItem && (
            <div className="lg:col-span-5 min-w-0">
              <CreativeDesignFigure
                item={posterItem}
                index={0}
                onInspect={handleOpenPreview}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>
          )}

          {/* Right Column: Asymmetric Pair (1:1 + 4:3) Stacked Over Wide 16:9 Cover */}
          <div className="lg:col-span-7 min-w-0 space-y-8 lg:space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-6 lg:gap-8 items-start">
              {socialItem && (
                <div className="sm:col-span-5 min-w-0">
                  <CreativeDesignFigure
                    item={socialItem}
                    index={1}
                    onInspect={handleOpenPreview}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
              )}

              {editorialItem && (
                <div className="sm:col-span-7 min-w-0">
                  <CreativeDesignFigure
                    item={editorialItem}
                    index={2}
                    onInspect={handleOpenPreview}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
              )}
            </div>

            {coverItem && (
              <div className="min-w-0">
                <CreativeDesignFigure
                  item={coverItem}
                  index={3}
                  onInspect={handleOpenPreview}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
