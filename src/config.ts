/**
 * Business details — the single place to edit contact info and links.
 * Source: easy.co.il/page/10149298
 */

/** Facebook page URL. Leave empty until Yoav sends the exact link; the icon is hidden while empty. */
export const FACEBOOK_URL = '';
/** Instagram profile URL. Leave empty until Yoav sends the exact link; the icon is hidden while empty. */
export const INSTAGRAM_URL = '';

export const BUSINESS = {
  nameHe: 'יואב ברוייר',
  titleHe: 'נגר והנדימן',
  fullNameHe: 'יואב ברוייר – נגר והנדימן',
  nameEn: 'Yoav Breuer',
  titleEn: 'Carpenter & Handyman',
  phoneDisplay: '052-3229488',
  phoneIntl: '+972523229488',
  whatsappNumber: '972523229488',
  email: 'ybreuer91@gmail.com',
  areaHe: 'פרזון, תל אביב-יפו',
  serviceAreaHe: 'תל אביב-יפו, בבית הלקוח ובתיאום מראש',
  areaEn: 'Tel Aviv-Yafo',
  serviceAreaEn: 'Tel Aviv-Yafo, at your home, by appointment',
  easyUrl: 'https://easy.co.il/page/10149298',
  easyRating: '8.9',
  easyReviews: 52,
  responseTimeHe: 'כחצי שעה',
  responseTimeEn: 'about half an hour',
} as const;

export const CREDIT = {
  label: 'עיצוב ופיתוח: רום באראט',
  url: 'https://romonepagermaker.com',
} as const;

export const telHref = `tel:${BUSINESS.phoneIntl}`;
export const mailHref = `mailto:${BUSINESS.email}`;

/** wa.me link, optionally with a prefilled message. */
export function waHref(text?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const WA_DEFAULT_HE = 'שלום יואב, הגעתי מהאתר ואשמח לשאול על עבודה.';
export const WA_DEFAULT_EN = 'Hi Yoav, I found you through your website and would like to ask about a job.';

export const NAV_HE = [
  { href: '/work', label: 'עבודות' },
  { href: '/services', label: 'שירותים' },
  { href: '/about', label: 'אודות' },
  { href: '/contact', label: 'צור קשר' },
] as const;
