import PaymentsContent from '../components/PaymentsContent.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Payments() {
  const { t } = useLang()
  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">{t('payments.title')}</h1>
      <PaymentsContent />
    </div>
  )
}
