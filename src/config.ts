// ---------- פרטי התקשרות ----------
// למלא כשיהיו הפרטים האמיתיים. כל עוד ריק, הכפתורים מובילים לאזור "צור קשר".
const whatsappNumber = '972543382705' // בפורמט בינלאומי ללא + ורווחים, למשל 9725XXXXXXXX
const instagramUser = '_emiink_'

// ההודעה שמופיעה מוכנה בוואטסאפ (\n = ירידת שורה)
const whatsappMessage = `
היי אמיליה, הגעתי דרך האתר ואשמח לקבוע קעקוע :)
הרעיון שלי:
מיקום בגוף:
גודל משוער:
`

export const contact = {
  whatsappUrl: whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : '#contact',
  whatsappLabel: whatsappNumber ? `וואטסאפ` : 'וואטסאפ]',
  instagramUrl: instagramUser ? `https://instagram.com/${instagramUser}` : '#contact',
  instagramHandle: `@${instagramUser || 'emiink'}`,
  address: '[כתובת הסטודיו]',
}

// ---------- פרטים משפטיים (הצהרת נגישות ומדיניות פרטיות) ----------
// שדה ריק מוצג באתר כ-[סוגריים]. למלא הכול לפני שהאתר עולה לאוויר.
const fill = (value: string, placeholder: string) => value || `[${placeholder}]`

export const legal = {
  updated: '2 בינואר 2027',
  businessName: fill('', 'שם מלא / שם העסק'),
  businessId: fill('', 'מספר עוסק'),
  businessAddress: fill('', 'כתובת העסק'),
  contactName: fill('', 'שם איש/ת הקשר'),
  email: fill('', 'כתובת מייל'),
  phone: whatsappNumber ? whatsappNumber.replace(/^972(\d{2})(\d{3})(\d{4})$/, '0$1-$2-$3') : '[טלפון]',
  hosting: fill('', 'שם ספק האחסון'),
  retention: fill('', 'תקופת השמירה, למשל שנה מהתור האחרון'),
  studioAccess: fill('', 'נגישות הסטודיו: חניה נגישה, כניסה ללא מדרגות, שירותים נגישים, או מה שלא קיים'),
}
