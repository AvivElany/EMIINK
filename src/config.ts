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
