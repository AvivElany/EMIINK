import type { Fact, FlashDesign, GalleryItem, NavLink, Picture, ProcessStep, Review } from '../interfaces/content.ts'

// כל התוכן של דף הבית. ערכים בסוגריים מרובעים ממתינים לפרטים אמיתיים.
// להוספת תמונה: לשים קובץ ב-public/images ולהוסיף src: '/images/...' ו-alt.

// ---------- ניווט ----------
export const navLinks: NavLink[] = [
  { href: '#gallery', label: 'עבודות' },
  { href: '#flash', label: 'פלאשים' },
  { href: '#about', label: 'עליי' },
  { href: '#process', label: 'איך זה עובד' },
  { href: '#contact', label: 'צור קשר' },
]

// ---------- פס רץ ----------
export const tickerWords = ['קומיקס', 'גיבורי-על', 'מארוול', 'DC', 'נבלים', 'צבע מלא', 'קווים חדים', 'עיצוב אישי']

// ---------- תמונות ראשיות ----------
export const heroPicture: Picture = { label: 'העבודה הכי שווה שלה' }
export const heroCaption = '[כיתוב על העבודה]'
export const aboutPicture: Picture = { label: 'תמונה שלה בסטודיו' }

// ---------- גלריה ----------
export const gallery: GalleryItem[] = [
  { label: 'קעקוע 1', shape: 'feature', src: '' },
  { label: 'קעקוע 2', shape: 'portrait', src: '' },
  { label: 'קעקוע 3', shape: 'square', src: '' },
  { label: 'קעקוע 4', shape: 'square', src: '' },
  { label: 'קעקוע 5', shape: 'square', src: '' },
  { label: 'קעקוע 6', shape: 'portrait', src: '' },
  { label: 'קעקוע 7', shape: 'banner', src: '' },
]

// ---------- פלאשים ----------
export const flashDesigns: FlashDesign[] = [
  { label: 'פלאש 1', name: '[שם העיצוב]', price: '[מחיר]', tilt: -1.5 },
  { label: 'פלאש 2', name: '[שם העיצוב]', price: '[מחיר]', tilt: 1 },
  { label: 'פלאש 3', name: '[שם העיצוב]', price: '[מחיר]', tilt: -1 },
  { label: 'פלאש 4', name: '[שם העיצוב]', price: '[מחיר]', tilt: 2 },
]

// ---------- עליי ----------
export const aboutText =
  '[כמה מילים בגוף ראשון ובשפה שלה: איך התחילה האהבה לקומיקס, איך הגיעה לקעקע, ומה הכי כיף לה בעבודה.]'

export const facts: Fact[] = [
  { title: 'הגיבור/ה האהוב/ה', text: '[מי ולמה]' },
  { title: 'הנבל/ה הכי שווה לקעקע', text: '[מי ולמה]' },
  { title: 'החוברת שהתחילה הכול', text: '[שם החוברת]' },
  { title: 'הכוח-העל שלי', text: '[משהו מצחיק עליה]' },
]

// ---------- תהליך ----------
export const processSteps: ProcessStep[] = [
  { title: 'שולחים הודעה', text: 'איזו דמות, מקום בגוף, גודל משוער. תמונות השראה מתקבלות באהבה.' },
  { title: 'מעצבים יחד', text: 'סקיצה אישית בסגנון קומיקס, שמשתפרת עד שהיא בדיוק מה שדמיינת.' },
  { title: 'יום הקעקוע', text: 'סטודיו נקי וסטרילי, מוזיקה, צחוקים, וכמה הפסקות שצריך.' },
  { title: 'החלמה', text: 'הוראות טיפול ברורות, ואני זמינה לכל שאלה גם אחרי.' },
]

// ---------- המלצות ----------
const emptyReview: Review = { quote: '[ציטוט אמיתי של לקוח/ה, מגוגל או מאינסטגרם]', author: '[שם הלקוח/ה]' }
export const reviews: Review[] = [emptyReview, emptyReview, emptyReview]
