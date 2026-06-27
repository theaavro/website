import type { StoryScene } from '../utils/visual/story-svg';

export interface GalleryItem {
  /** Programmatic vignette — omit when `image` is set */
  scene?: StoryScene;
  /** Static placeholder or project photograph — takes precedence over `scene` */
  image?: string;
  alt: string;
  label: string;
}

/** Swap `image` paths for real project photos when ready — keep labels and alt text. */
const galleryItems: GalleryItem[] = [
  {
    image: '/images/gallery/residence.svg',
    alt: 'Placeholder — private residence interior',
    label: 'Private residences',
  },
  {
    image: '/images/gallery/workplace.svg',
    alt: 'Placeholder — workplace interior',
    label: 'Workplaces',
  },
  {
    image: '/images/gallery/hospitality.svg',
    alt: 'Placeholder — hospitality or retail interior',
    label: 'Hospitality & retail',
  },
  {
    image: '/images/gallery/kitchen.svg',
    alt: 'Placeholder — kitchen and counters',
    label: 'Kitchens & counters',
  },
  {
    image: '/images/gallery/woodwork.svg',
    alt: 'Placeholder — on-site custom woodwork',
    label: 'Craft & woodwork',
  },
];

export const ATELIER_PROCESS = [
  {
    title: 'Listen',
    description:
      'We start with your space and how you use it — at home, at work, or across the counter.',
  },
  {
    title: 'Draw',
    description:
      'Sketches and material samples come first. Proportion is settled before anything reaches the workshop.',
  },
  {
    title: 'Build',
    description:
      'We craft custom woodwork and furniture on-site. Steel and glass are made to our drawings by makers we trust.',
  },
  {
    title: 'Install',
    description:
      'We fit, finish, and sign off — with the same care through every phase of the project.',
  },
];

export const PROCESS_NOTE =
  'When ready-made is the smarter choice on cost or timeline, we say so — and handle it for you.';

export { galleryItems };
