let formatLang = 'en'

export function setFormatLang(lang) {
  formatLang = lang === 'ar' ? 'ar' : 'en'
}

function currentLang(language) {
  if (language === 'ar' || language === 'en') return language
  if (typeof document !== 'undefined') {
    const attribute = document.documentElement.lang
    if (attribute === 'ar' || attribute === 'en') return attribute
  }
  return formatLang
}

// Always Western digits; Arabic locale uses the latn numbering system.
function numberLocale(language) {
  return currentLang(language) === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US'
}

export function formatBalance(value, language) {
  return Number(value).toLocaleString(numberLocale(language), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    numberingSystem: 'latn'
  })
}

export function formatNumber(n, language) {
  return Number(n).toLocaleString(numberLocale(language), { numberingSystem: 'latn' })
}

export function formatEGP(n, language) {
  const digits = Number.isInteger(n) ? formatNumber(n, language) : formatBalance(n, language)
  return currentLang(language) === 'ar' ? `${digits} ج.م` : `EGP ${digits}`
}

export function formatPhone(n) {
  // Phone numbers are never translated; normalise to Western digits.
  const digits = String(n).replace(/[^0-9]/g, '')
  return digits.slice(0, 3) + ' ' + digits.slice(3, 7) + ' ' + digits.slice(7)
}

export function formatDate(value, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  const date = value instanceof Date ? value : new Date(value)
  return date.toLocaleDateString(
    currentLang() === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB',
    { numberingSystem: 'latn', ...options }
  )
}
