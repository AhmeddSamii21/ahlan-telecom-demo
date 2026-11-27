import { useMemo } from 'react'
import Page from './Page.jsx'
import Meter from './Meter.jsx'
import { Icon } from './Icon.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatPhone } from '../utils/format.js'
import { getRemaining } from '../utils/usage.js'

const rows = [
  { key: 'data', icon: 'data', label: 'usage.labelData', unit: 'common.gb', dec: 1 },
  { key: 'minutes', icon: 'phone', label: 'usage.labelMinutes', unit: 'common.min', dec: 0 },
  { key: 'sms', icon: 'msg', label: 'usage.labelSms', unit: 'common.sms', dec: 0 }
]

export default function UsagePage() {
  const { account, getPlan, pop, push, replace, goOffers } = useApp()
  const { lang, t, pick } = useLang()
  const plan = getPlan(account.planId)
  const { totals, left } = getRemaining(account, plan)
  const max = Math.max(...account.daily, 1)
  const days = useMemo(() => {
    const today = new Date()
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(today)
      day.setDate(today.getDate() - (6 - i))
      return day.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'short' })
    })
  }, [lang])

  return (
    <Page title={t('usage.title')} onBack={pop}>
      <div className="desk-cols cols-half">
        <div className="col">
          <section className="card plan-head">
            <small>{formatPhone(account.number)}</small>
            <strong>{plan.name}</strong>
            <span>{t('usage.renews', { date: pick(account.renews, lang) })}</span>
          </section>

          <div className="stack tight">
            {rows.map(({ key, icon, label, unit, dec }) => {
              const used = account.used[key]
              const total = totals[key]
              return (
                <section className="card usage-row" key={key}>
                  <div className="usage-top">
                    <span className="ic t1"><Icon name={icon} size={20} /></span>
                    <strong>{t(label)}</strong>
                    <b>{left[key].toFixed(dec)} <small>{t('usage.left', { unit: t(unit) })}</small></b>
                  </div>
                  <Meter
                    value={used}
                    max={total}
                    tone={used / total > 0.85 ? 'hot' : undefined}
                  />
                  <small className="usage-sub">
                    {t('usage.used', { used: used.toFixed(dec), total, unit: t(unit) })}
                  </small>
                </section>
              )
            })}
          </div>
        </div>

        <div className="col">
          <section className="card chart">
            <div className="sub-h tight">
              <h3>{t('usage.chartTitle')}</h3>
              <small>{t('usage.chartSub', { unit: t('common.gb') })}</small>
            </div>
            <div
              className="bars"
              role="img"
              aria-label={t('usage.chartAria', {
                values: account.daily.map((value) => value.toFixed(1)).join(', '),
                unit: t('common.gb')
              })}
            >
              {account.daily.map((value, i) => (
                <div className={'bar' + (i === account.daily.length - 1 ? ' today' : '')} key={i}>
                  <span className="bar-v">{value.toFixed(1)}</span>
                  <i style={{ height: Math.max(6, value / max * 84) + 'px' }} />
                  <span className="bar-d">{days[i]}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="two">
            <button className="btn btn-primary" type="button" onClick={() => goOffers('Data')}>
              {t('usage.buyData')}
            </button>
            <button className="btn btn-soft" type="button" onClick={() => replace({ name: 'plan' })}>
              {t('usage.managePlan')}
            </button>
          </div>

          <button className="link self" type="button" onClick={() => push({ name: 'notifications' })}>
            {t('usage.viewAlerts')}
            <Icon name="chev-r" size={16} />
          </button>
        </div>
      </div>
    </Page>
  )
}
