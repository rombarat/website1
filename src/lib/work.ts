import type { ImageMetadata } from 'astro';
import { WORK, CATEGORIES, type Category, type WorkEntry } from '../data/work';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/work/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

export interface WorkItem extends WorkEntry {
  category: Category;
  image: ImageMetadata;
  categoryHe: string;
  categoryEn: string;
}

function resolve(entry: WorkEntry): WorkItem | null {
  const mod = files[`../assets/work/${entry.file}`];
  if (!mod || !entry.category || !entry.alt.trim()) return null;
  const cat = CATEGORIES.find((c) => c.id === entry.category)!;
  return { ...entry, category: entry.category, image: mod.default, categoryHe: cat.he, categoryEn: cat.en };
}

/** Every photo that is present and fully described, in list order. */
export const workItems: WorkItem[] = WORK.map(resolve).filter((x): x is WorkItem => x !== null);

const skipped = WORK.length - workItems.length;
if (skipped > 0 && import.meta.env.DEV) {
  console.warn(`[work] ${skipped} photo(s) hidden: missing file, category or alt text (see src/data/work.ts).`);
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
