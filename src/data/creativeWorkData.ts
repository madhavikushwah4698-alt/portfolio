import sampleTypographyPoster from '../assets/images/sample_typography_poster_1797349302419.jpg';
import sampleSocialCreative from '../assets/images/sample_social_creative_1797349300194.jpg';
import sampleEditorialLayout from '../assets/images/sample_editorial_layout_1797349301654.jpg';
import samplePresentationCover from '../assets/images/sample_presentation_cover_1797349302729.jpg';

export type CreativeWorkAspect = 'portrait' | 'square' | 'landscape' | 'wide';

export interface CreativeWorkItem {
  id: string;
  index: string;
  title: string;
  category: string;
  aspect: CreativeWorkAspect;
  imageSrc: string;
  imageAlt: string;
  isSamplePlaceholder: boolean;
}

export const CREATIVE_WORK_CONTENT = {
  eyebrow: 'Visual Exploration',
  heading: 'Creative Work',
  introduction:
    'A collection of visual experiments and creative designs exploring typography, composition, and visual storytelling.',
  sampleNote: 'Sample design placeholders · Ready to replace with Canva exports',
} as const;

/**
 * Replace any `imageSrc`, `title`, `category`, and `imageAlt` below with your own
 * exported Canva designs (for example: `/creative-work/poster-01.png` placed in `public/creative-work/`)
 * and set `isSamplePlaceholder` to `false`.
 */
export const CREATIVE_WORK_ITEMS: readonly CreativeWorkItem[] = [
  {
    id: 'sample-typography-poster',
    index: '01',
    title: 'Swiss Grid & Type Study',
    category: 'Typography Poster',
    aspect: 'portrait',
    imageSrc: sampleTypographyPoster,
    imageAlt:
      'Sample typography poster design exploring geometric letterforms and modular grid proportions on warm ivory paper',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-social-creative',
    index: '02',
    title: 'Minimal Brand Post Concept',
    category: 'Social Media Creative',
    aspect: 'square',
    imageSrc: sampleSocialCreative,
    imageAlt:
      'Sample square social media creative framing product photography with delicate architectural linework and neutral stone tones',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-editorial-layout',
    index: '03',
    title: 'Monograph Spread Concept',
    category: 'Editorial Layout',
    aspect: 'landscape',
    imageSrc: sampleEditorialLayout,
    imageAlt:
      'Sample two-page editorial layout spread pairing structured serif and sans-serif columns with monochrome architectural imagery',
    isSamplePlaceholder: true,
  },
  {
    id: 'sample-presentation-cover',
    index: '04',
    title: 'Creative Direction Deck Cover',
    category: 'Presentation Cover',
    aspect: 'wide',
    imageSrc: samplePresentationCover,
    imageAlt:
      'Sample widescreen presentation cover exploring balanced grid hierarchy, muted taupe accents, and bold editorial headlines',
    isSamplePlaceholder: true,
  },
];
