import { Icon } from '../Icon.jsx'
import SectionHeader from '../SectionHeader.jsx'
import UsageRing from '../UsageRing.jsx'
import TxRow from '../TxRow.jsx'
import { useApp } from '../../state/AppContext.jsx'
import { formatNumber } from '../../utils/format.js'
import { getRemaining } from '../../utils/usage.js'

export default function ActivitySection() {
  const { account, getPlan, push, goTab } = useApp()
  const { left, totals } = getRemaining(account, getPlan(account.planId))

  return (
    <section className="activity-section">
      <SectionHeader title="Account activity" badge="Demo" />

      <button
        className="card usage-card"
        type="button"
        aria-label="Open usage details"
        onClick={() => push({ name: 'usage' })}
      >
        <UsageRing
          pct={left.data / totals.data}
          label="Data"
          value={left.data.toFixed(1) + ' GB left'}
          tint="var(--ring-1)"
        />
        <UsageRing
          pct={left.minutes / totals.minutes}
          label="Minutes"
          value={formatNumber(left.minutes) + ' left'}
          tint="var(--ring-2)"
        />
        <UsageRing
          pct={left.sms / totals.sms}
          label="SMS"
          value={formatNumber(left.sms) + ' left'}
          tint="var(--ring-3)"
        />
      </button>

      <div className="sub-h">
        <h3>Recent</h3>
        <button className="link" type="button" onClick={() => goTab('payments')}>
          See all
          <Icon name="chev-r" size={16} />
        </button>
      </div>

      {account.tx.length === 0 ? (
        <div className="empty">
          <div className="empty-ic">
            <Icon name="receipt" size={26} />
          </div>
          <strong>No activity yet</strong>
          <p>Recharges, bills and purchases will show up here.</p>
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
