import type { ImageMetadata } from 'astro';
import { WORK, CATEGORIES, HERO_DIMENSIONS, type Category, type WorkEntry } from '../data/work';
import { STOCK, STOCK_HERO_DIMENSIONS } from '../data/stock';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/work/*.{jpg,jpeg,png,webp}',
  { eager: true },
);
const stockFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/stock/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export interface WorkItem extends WorkEntry {
  category: Category;
  image: ImageMetadata;
  categoryHe: string;
  categoryEn: string;
}

function resolve(entry: WorkEntry, dir: 'work' | 'stock' = 'work'): WorkItem | null {
  const mod = (dir === 'work' ? files : stockFiles)[`../assets/${dir}/${entry.file}`];
  if (!mod || !entry.category || !entry.alt.trim()) return null;
  const cat = CATEGORIES.find((c) => c.id === entry.category)!;
  return { ...entry, category: entry.category, image: mod.default, categoryHe: cat.he, categoryEn: cat.en };
}

const realItems = WORK.map((e) => resolve(e)).filter((x): x is WorkItem => x !== null);

/**
 * True while no real photo of Yoav's is described yet: the site then shows the
 * temporary stock photos from src/data/stock.ts. Replace before going live.
 */
export const usingStock = realItems.length === 0;

/** Every photo that is present and fully described, in list order. */
export const workItems: WorkItem[] = usingStock
  ? STOCK.map((e) => resolve(e, 'stock')).filter((x): x is WorkItem => x !== null)
  : realItems;

export const heroDimensions = usingStock ? STOCK_HERO_DIMENSIONS : HERO_DIMENSIONS;

if (usingStock) {
  console.warn('[work] Showing TEMPORARY stock photos — add Yoav\'s real photos in src/data/work.ts before going live.');
} else if (realItems.length < WORK.length && import.meta.env.DEV) {
  console.warn(`[work] ${WORK.length - realItems.length} photo(s) hidden: missing file, category or alt text (see src/data/work.ts).`);
}

/** Largest usable photo, preferring the one marked as hero. */
export const heroItem: WorkItem | undefined =
  workItems.find((w) => w.hero) ??
  [...workItems].filter((w) => !w.lowRes).sort((a, b) => b.image.width * b.image.height - a.image.width * a.image.height)[0];

/** Six photos for the home page: those marked `featured` first, then the rest. */
export const featuredItems: WorkItem[] = [
  ...workItems.filter((w) => w.featured !== undefined).sort((a, b) => a.featured! - b.featured!),
  ...workItems.filter((w) => w.featured === undefined && w !== heroItem && !w.lowRes),
].slice(0, 6);

export function coverFor(category: Category): WorkItem | undefined {
  const inCat = workItems.filter((w) => w.category === category);
  return inCat.find((w) => w.serviceCover) ?? inCat.find((w) => !w.lowRes) ?? inCat[0];
}

/** Categories that actually have photos, for the gallery filter. */
export const usedCategories = CATEGORIES.filter((c) => workItems.some((w) => w.category === c.id));
