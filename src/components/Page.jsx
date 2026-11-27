import { Icon } from './Icon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Page({ title, onBack, right, children }) {
  const { t } = useLang()
  return (
    <section className="page page-view" aria-label={title}>
      <div className="topbar gut">
        <button className="ibtn" type="button" aria-label={t('common.back')} onClick={onBack}>
          <Icon name="chev-l" />
        </button>
        <h1 className="topbar-title">{title}</h1>
        <div className="topbar-right">{right}</div>
      </div>
      <div className="page-scroll">
        <div className="page-body gut">{children}</div>
      </div>
    </section>
  )
}
