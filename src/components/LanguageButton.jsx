import { useLang } from '../i18n/LanguageContext.jsx'

export default function LanguageButton() {
  const { lang, toggleLang, t } = useLang()
  const target = lang === 'ar' ? 'EN' : 'ع'

  return (
    <button
      className="lang-btn"
      type="button"
      aria-label={t('lang.switchLabel')}
      onClick={toggleLang}
    >
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17" />
        <path d="M12 3.5c2.5 2.3 3.5 5.2 3.5 8.5s-1 6.2-3.5 8.5c-2.5-2.3-3.5-5.2-3.5-8.5s1-6.2 3.5-8.5z" />
      </svg>
      <span className="lang-code" aria-hidden="true">{target}</span>
    </button>
  )
}
