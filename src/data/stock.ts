/**
 * TEMPORARY stock photos (Unsplash License) — NOT Yoav's work.
 * Shown only while src/data/work.ts has no described real photos.
 * As soon as one real photo is filled in there, the site switches to the real
 * photos and these are ignored. Delete src/assets/stock/ and this file once
 * all real photos are in. Credits: src/assets/stock/CREDITS.md
 */
import type { WorkEntry } from './work';

export const STOCK: WorkEntry[] = [
  { file: 'hero-kitchen.jpg', category: 'kitchens', hero: true, alt: 'מטבח עם אי מרכזי בבסיס עץ, כיסאות בר ומדפים פתוחים מעץ על קיר שיש', altEn: 'Kitchen with a wood-base island, bar stools and open wooden shelves on a marble wall' },
  { file: 'gal-bedroom.jpg', category: 'storage', featured: 1, serviceCover: true, alt: 'חדר שינה עם קיר ארונות לבן, כוורת מדפים מעץ ומיטה עם בסיס עץ', altEn: 'Bedroom with a white built-in wardrobe wall, wooden shelving and a wood bed base' },
  { file: 'gal-dining.jpg', category: 'furniture', featured: 2, serviceCover: true, alt: 'תקריב של שולחן עגול מעץ מלא וכיסאות עץ מעוצבים', altEn: 'Close-up of a round solid wood table and wooden chairs' },
  { file: 'gal-kitchen-wood.jpg', category: 'kitchens', featured: 3, alt: 'ארונות מטבח עליונים מעץ כהה מעל מגירות לבנות ומשטח שיש', altEn: 'Dark wood upper kitchen cabinets above white drawers and a stone counter' },
  { file: 'cat-vanity.jpg', category: 'storage', featured: 4, alt: 'ארון אמבטיה עם חזית עץ מחורצת, כיור מונח ומראה עגולה מוארת', altEn: 'Bathroom vanity with a fluted wooden front, vessel sink and round lit mirror' },
  { file: 'cat-outdoor.jpg', category: 'furniture', featured: 5, alt: 'כורסאות ושולחן נמוך מעץ במרפסת גינה', altEn: 'Wooden lounge chairs and a low table on a garden patio' },
  { file: 'band-workshop.jpg', category: 'repairs', featured: 6, serviceCover: true, alt: 'סדנת נגרות עם שולחנות עבודה, כלים ועצים', altEn: 'Carpentry workshop with workbenches, tools and timber' },
  { file: 'cat-kitchen.jpg', category: 'kitchens', serviceCover: true, alt: 'מטבח עם ארונות עליונים ותחתונים בגימור עץ בהיר ומשטח עבודה כהה', altEn: 'Kitchen with light wood upper and lower cabinets and a dark counter' },
  { file: 'gal-kitchen-dark.jpg', category: 'kitchens', alt: 'פינת מטבח עם משטח שחור, ארונות בגוון עץ ומדפים פתוחים', altEn: 'Kitchen corner with a black counter, wood-tone cabinets and open shelves' },
  { file: 'gal-vanity-green.jpg', category: 'storage', alt: 'ארון אמבטיה כפול בצבע ירוק עם מגירות וידיות זהב', altEn: 'Green double bathroom vanity with drawers and brass handles' },
  { file: 'hero-vanity.jpg', category: 'storage', alt: 'שני ארונות אמבטיה מעץ עם משטח שיש ומראות עגולות', altEn: 'Two wooden bathroom vanities with marble tops and round mirrors' },
  { file: 'cat-home.jpg', category: 'furniture', alt: 'שולחן אוכל מעץ עם כיסאות כהים בחדר אוכל מואר', altEn: 'Wooden dining table with dark chairs in a bright dining room' },
];

/** Dimension overlay for the stock hero photo (illustrative only). */
export const STOCK_HERO_DIMENSIONS = { widthCm: 320, heightCm: 260 };
