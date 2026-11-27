import { Icon } from '../Icon.jsx'
import SectionHeader from '../SectionHeader.jsx'
import UsageRing from '../UsageRing.jsx'
import TxRow from '../TxRow.jsx'
import { useApp } from '../../state/AppContext.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'
import { formatNumber } from '../../utils/format.js'
import { getRemaining } from '../../utils/usage.js'

export default function ActivitySection() {
  const { account, getPlan, push, goTab } = useApp()
  const { t } = useLang()
  const { left, totals } = getRemaining(account, getPlan(account.planId))

  return (
    <section className="activity-section">
      <SectionHeader title={t('home.accountActivity')} badge={t('common.demo')} />

      <button
        className="card usage-card"
        type="button"
        aria-label={t('home.openUsage')}
        onClick={() => push({ name: 'usage' })}
      >
        <UsageRing
          pct={left.data / totals.data}
          label={t('home.data')}
          value={t('home.gbLeft', { n: left.data.toFixed(1) })}
          tint="var(--ring-1)"
        />
        <UsageRing
          pct={left.minutes / totals.minutes}
          label={t('home.minutes')}
          value={t('home.left', { n: formatNumber(left.minutes) })}
          tint="var(--ring-2)"
        />
        <UsageRing
          pct={left.sms / totals.sms}
          label={t('home.sms')}
          value={t('home.left', { n: formatNumber(left.sms) })}
          tint="var(--ring-3)"
        />
      </button>

      <div className="sub-h">
        <h3>{t('home.recent')}</h3>
        <button className="link" type="button" onClick={() => goTab('payments')}>
          {t('home.seeAll')}
          <Icon name="chev-r" size={16} />
        </button>
      </div>

      {account.tx.length === 0 ? (
        <div className="empty">
          <div className="empty-ic">
            <Icon name="receipt" size={26} />
          </div>
          <strong>{t('home.noActivity')}</strong>
          <p>{t('home.noActivityBody')}</p>
        </div>
      ) : (
        <ul className="card list">
          {account.tx.slice(0, 4).map((tx) => (
            <TxRow key={tx.id} tx={tx} />
          ))}
        </ul>
      )}
    </section>
  )
}
