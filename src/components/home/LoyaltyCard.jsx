import { Icon } from '../Icon.jsx'
import { useApp } from '../../state/AppContext.jsx'
import { formatNumber } from '../../utils/format.js'
import { getTierInfo } from '../../utils/loyalty.js'

export default function LoyaltyCard() {
  const { account, push } = useApp()
  const { tier, next, toNext, pct } = getTierInfo(account.points)

  return (
    <section className="loyal" aria-label="Loyalty points">
      <span className="bub b1" />
      <span className="bub b2" />
      <span className="bub b3" />

      <div className="loyal-main">
        <span className="eyebrow">
          <Icon name="star" size={14} />
          {tier} member
        </span>
        <div className="loyal-pts">
          <b>{formatNumber(account.points)}</b>
          <span>points</span>
        </div>
        {next ? (
          <div className="loyal-prog">
            <div className="meter on-dark">
              <i style={{ width: pct * 100 + '%' }} />
            </div>
            <small>{formatNumber(toNext)} pts to {next}</small>
          </div>
        ) : (
          <small>Top tier reached</small>
        )}
      </div>

      <button
        className="btn btn-white btn-sm loyal-btn"
        type="button"
        onClick={() => push({ name: 'rewards' })}
      >
        <Icon name="gift" size={17} />
        View rewards
      </button>
    </section>
  )
}
