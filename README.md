# יואב ברוייר – נגר והנדימן

אתר תדמית סטטי: Astro 7 + Tailwind CSS 4, עברית RTL, עם עמוד אחד באנגלית.

## עמודים

| כתובת | עמוד |
|---|---|
| `/` | בית |
| `/work` | עבודות: גלריה עם סינון ו-lightbox (אפשר לקשר לסינון: `/work?c=kitchens`) |
| `/services` | שירותים: סקירה של ארבעת התחומים |
| `/services/storage` | ספריות ואחסון בהתאמה |
| `/services/kitchens` | נגרות מטבחים |
| `/services/furniture` | רהיטי עץ מלא |
| `/services/handyman` | הנדימן ותיקונים |
| `/about` | אודות |
| `/contact` | צור קשר: טופס שנפתח כהודעת וואטסאפ |
| `/en` | English |
| `/accessibility` | הצהרת נגישות |

## ⚠️ לפני העלייה לאוויר: להחליף את תמונות הסטוק

כרגע האתר מציג **תמונות סטוק זמניות** מ-Unsplash (`src/assets/stock/`, קרדיטים ב-`CREDITS.md` שבאותה תיקייה). **אלה לא העבודות של יואב**, ואסור שיעלו לאוויר כ"עבודות", כי הגלריה מציגה אותן כעבודות שהוא בנה.

איך מחליפים:
1. מעתיקים את התמונות של יואב ל-`src/assets/work/`.
2. ב-`src/data/work.ts` ממלאים לכל תמונה `category` ו-`alt` (אפשר גם `altEn`), ומסמנים `hero: true` לתמונה הראשית ו-`featured: 1–6` לתמונות בעמוד הבית.
3. ברגע שיש בקובץ אפילו תמונה אמיתית אחת עם קטגוריה ו-alt, האתר עובר אוטומטית לתמונות האמיתיות ומפסיק להציג את הסטוק.
4. בסוף מוחקים את `src/assets/stock/` ואת `src/data/stock.ts`, ומעדכנים את `HERO_DIMENSIONS` למידות האמיתיות של העבודה שבתמונה הראשית.

כל עוד הסטוק פעיל, ה-build מדפיס אזהרה.

## הרצה מקומית

דרוש Node 22 ומעלה.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` מייצר את האתר בתיקייה `dist/`, ו-`npm run preview` מגיש אותו מקומית.

## איפה עורכים מה

- **פרטי העסק, טלפון, מייל, קישורי רשתות:** `src/config.ts`. את `FACEBOOK_URL` ואת `INSTAGRAM_URL` ממלאים שם, והאייקונים בפוטר מופיעים רק אחרי שהם מולאו.
- **תמונות העבודות:** הקבצים נמצאים ב-`src/assets/work/`, והתיאורים ב-`src/data/work.ts`. לכל תמונה יש קטגוריה, טקסט alt בעברית (ואופציונלית באנגלית), ושדות שקובעים אם היא תמונת ה-hero, אחת משש התמונות הנבחרות בעמוד הבית או התמונה של שירות. תמונה מופיעה באתר רק אם יש לה קובץ, קטגוריה וטקסט alt.
- **המידות על תמונת ה-hero:** `HERO_DIMENSIONS` ב-`src/data/work.ts`.
- **טקסטים של שירותים, "איך זה עובד" והביקורת:** `src/data/services.ts`. כל שירות שמוסיפים שם מקבל אוטומטית עמוד משלו ב-`/services/<id>`, ומופיע בפוטר.
- **צבעים ופונטים:** `src/styles/global.css` (בלוק `@theme`).

כל התמונות עוברות דרך `astro:assets`: המרה ל-WebP, srcset בכמה רוחבים ו-lazy loading. תמונת השיתוף (Open Graph) נוצרת אוטומטית מתמונת ה-hero.

## פריסה ל-Vercel דרך GitHub

1. מעלים את הריפו ל-GitHub (כבר קיים: `rombarat/website1`).
2. ב-Vercel: **Add New… ← Project**, בוחרים את הריפו ולוחצים **Import**.
3. Vercel מזהה את Astro לבד. ההגדרות צריכות להיות:
   - Framework Preset: **Astro**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. לוחצים **Deploy**. מכאן כל push לענף הראשי מעלה גרסה חדשה, וכל ענף אחר מקבל כתובת תצוגה מקדימה.
5. **דומיין משלכם:** ב-**Settings ← Domains** מוסיפים את הדומיין ומעדכנים את רשומות ה-DNS לפי ההוראות של Vercel. אחר כך, ב-**Settings ← Environment Variables**, מוסיפים `SITE_URL` עם הכתובת המלאה (למשל `https://example.co.il`) ומריצים Redeploy, כדי שה-canonical, ה-sitemap וה-Open Graph יצביעו לדומיין הנכון. כל עוד `SITE_URL` לא מוגדר, האתר משתמש בכתובת הייצור של Vercel.

## SEO

- לכל עמוד יש title, description, canonical ו-Open Graph.
- `sitemap-index.xml` נוצר בכל build, ו-`robots.txt` מצביע אליו.
- נתונים מובנים מסוג schema.org `HomeAndConstructionBusiness` (טלפון, מייל, אזור שירות, דירוג באיזי) נמצאים ב-`src/layouts/Base.astro`.
