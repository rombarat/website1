/**
 * Yoav's work photos — the single list that drives the home page, the gallery,
 * the services page and the hero.
 *
 * Files live in src/assets/work/ under their original easy.co.il names.
 * An entry is shown on the site only when its file exists AND it has a
 * category and an alt text, so nothing half-described ever goes live.
 *
 * TODO: the photos could not be downloaded in the build environment
 * (media.easy.co.il was blocked). Once they are in src/assets/work/, look at
 * each one and fill in `category` and `alt` below, then pick `hero` / `featured`.
 */

export type Category = 'libraries' | 'storage' | 'kitchens' | 'furniture' | 'repairs';

export const CATEGORIES: { id: Category; he: string; en: string }[] = [
  { id: 'libraries', he: 'ספריות', en: 'Bookshelves' },
  { id: 'storage', he: 'ארונות ואחסון', en: 'Cabinets & storage' },
  { id: 'kitchens', he: 'מטבחים', en: 'Kitchens' },
  { id: 'furniture', he: 'רהיטים', en: 'Furniture' },
  { id: 'repairs', he: 'תיקונים והתקנות', en: 'Repairs & installs' },
];

export interface WorkEntry {
  /** File name in src/assets/work/ */
  file: string;
  category: Category | null;
  /** Descriptive Hebrew alt text (what is in the photo, not "image of"). */
  alt: string;
  /** Optional English alt for the English page. Falls back to the category name. */
  altEn?: string;
  /** One of the 6 photos on the home page (in this order). */
  featured?: number;
  /** The single hero photo. Must be a sharp, high-resolution image. */
  hero?: boolean;
  /** Use as the representative photo on the services page for its category. */
  serviceCover?: boolean;
  /** Too small or soft to show large — never use in hero or as a big tile. */
  lowRes?: boolean;
}

export const WORK: WorkEntry[] = [
  { file: '10149298_1764655223277_0.jpg', category: null, alt: '' },
  { file: '10149298_1764655153359_0.jpg', category: null, alt: '' },
  { file: '10149298_1776434734742_0.jpg', category: null, alt: '' },
  { file: '10149298_1774363051474_0.jpg', category: null, alt: '' },
  { file: '10149298_1772037540686_0.jpg', category: null, alt: '' },
  { file: '10149298_1770134852533_1.jpg', category: null, alt: '' },
  { file: '10149298_1770134852533_0.jpg', category: null, alt: '' },
  { file: '10149298_1767690403074_1.jpg', category: null, alt: '' },
  { file: '10149298_1767690403074_0.jpg', category: null, alt: '' },
  { file: '10149298_1766139076380_1.jpg', category: null, alt: '' },
  { file: '10149298_1766139076380_0.jpg', category: null, alt: '' },
  { file: '10149298_1764655376306_4.jpg', category: null, alt: '' },
  { file: '10149298_1764655376306_3.jpg', category: null, alt: '' },
  { file: '10149298_1764655376306_2.jpg', category: null, alt: '' },
  { file: '10149298_1764655376306_1.jpg', category: null, alt: '' },
  { file: '10149298_1764655376306_0.jpg', category: null, alt: '' },
  // Possibly a logo (PNG). If it is, move it to src/assets/logo.png instead.
  { file: '10149298_1744109822400_0.png', category: null, alt: '' },
];

/**
 * Hero dimension overlay, in cm, drawn over the hero photo.
 * TODO: replace with the real measurements of the hero piece (ask Yoav).
 */
export const HERO_DIMENSIONS = { widthCm: 240, heightCm: 260 };
