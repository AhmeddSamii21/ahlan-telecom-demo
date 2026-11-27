import { Icon } from '../Icon.jsx'
import { useApp } from '../../state/AppContext.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'
import { formatNumber } from '../../utils/format.js'
import { getTierInfo } from '../../utils/loyalty.js'

export default function LoyaltyCard() {
  const { account, push } = useApp()
  const { t, lang, pick } = useLang()
  const { tier, next, toNext, pct } = getTierInfo(account.points)
  const tierLabel = pick(tier, lang)
  const nextLabel = next ? pick(next, lang) : ''

  return (
    <section className="loyal" aria-label={t('home.loyaltyLabel')}>
      <span className="bub b1" />
      <span className="bub b2" />
      <span className="bub b3" />

      <div className="loyal-main">
        <span className="eyebrow">
          <Icon name="star" size={14} />
          {t('home.member', { tier: tierLabel })}
        </span>
        <div className="loyal-pts">
          <b>{formatNumber(account.points)}</b>
          <span>{t('common.points')}</span>
        </div>
        {next ? (
          <div className="loyal-prog">
            <div className="meter on-dark">
              <i style={{ width: pct * 100 + '%' }} />
            </div>
            <small>{t('home.toNext', { n: formatNumber(toNext), tier: nextLabel })}</small>
          </div>
        ) : (
          <small>{t('home.topTier')}</small>
        )}
      </div>

      <button
        className="btn btn-white btn-sm loyal-btn"
        type="button"
        onClick={() => push({ name: 'rewards' })}
      >
        <Icon name="gift" size={17} />
        {t('home.viewRewards')}
      </button>
    </section>
  )
}
