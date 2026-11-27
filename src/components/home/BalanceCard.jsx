import { Icon } from '../Icon.jsx'
import { useApp } from '../../state/AppContext.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'
import { formatBalance } from '../../utils/format.js'

export default function BalanceCard() {
  const { account, hide, toggleHide, getPlan, openRecharge, push } = useApp()
  const { t, lang, pick } = useLang()

  return (
    <section className="bal">
      <span className="bub b1" />
      <span className="bub b2" />
      <span className="bub b3" />

      <div className="bal-top">
        <h2 className="bal-plan">{getPlan(account.planId).name}</h2>
        <div className="chips">
          <span className="chip">
            <i className="dot" />{t('common.active')}
          </span>
          <span className="chip">
            {t('home.renews', { date: pick(account.renews, lang) })}
          </span>
        </div>
        <button
          className="ibtn ghost"
          type="button"
          aria-pressed={hide}
          aria-label={t(hide ? 'home.showBalance' : 'home.hideBalance')}
          onClick={toggleHide}
        >
          <Icon name={hide ? 'eye-off' : 'eye'} />
        </button>
      </div>

      <div className="bal-amt" aria-live="polite">
        <small>{t('home.availableBalance')}</small>
        <div>
          <span className="cur">{t('common.currency')}</span>
          <b data-testid="balance">{hide ? '••••' : formatBalance(account.balance)}</b>
        </div>
      </div>

      <button className="btn btn-white btn-lg" type="button" onClick={openRecharge}>
        <Icon name="plus" />
        {t('common.recharge')}
      </button>

      <div className="bal-sec">
        <button className="btn btn-glass" type="button" onClick={() => push({ name: 'usage' })}>
          <Icon name="chart" />
          {t('home.usage')}
        </button>
        <button className="btn btn-glass" type="button" onClick={() => push({ name: 'plan' })}>
          <Icon name="sliders" />
          {t('home.managePlan')}
        </button>
      </div>
    </section>
  )
}
