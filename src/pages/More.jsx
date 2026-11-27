import { useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import NavRow from '../components/NavRow.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Segmented from '../components/Segmented.jsx'
import Toggle from '../components/Toggle.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatNumber, formatPhone } from '../utils/format.js'

const themeOptions = [
  { id: 'system', label: { ar: 'تلقائي', en: 'Auto' } },
  { id: 'light', label: { ar: 'فاتح', en: 'Light' } },
  { id: 'dark', label: { ar: 'داكن', en: 'Dark' } }
]

export default function More() {
  const {
    accounts,
    activeId,
    account,
    name,
    letter,
    switchAccount,
    theme,
    setTheme,
    resetDemo,
    push,
    getPlan
  } = useApp()
  const { lang, t, pick } = useLang()
  const [offerAlerts, setOfferAlerts] = useState(true)
  const [billReminders, setBillReminders] = useState(true)
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">{t('more.title')}</h1>

      <div className="desk-cols cols-half">
        <div className="col">
          <section className="card profile">
            <span className="avatar lg">{letter}</span>
            <div>
              <strong>{name}</strong>
              <small>{pick(account.label, lang)}, {formatPhone(account.number)}</small>
            </div>
          </section>

          <SectionHeader title={t('more.myLines')} />
          <div className="card list" role="radiogroup" aria-label={t('more.switchLine')}>
            {accounts.map((item) => (
              <button
                key={item.id}
                className="row"
                type="button"
                role="radio"
                aria-checked={item.id === activeId}
                onClick={() => switchAccount(item.id)}
              >
                <span className="ic t2">
                  <Icon name="phone" size={20} />
                </span>
                <span className="row-main">
                  <strong>{pick(item.label, lang)}</strong>
                  <small>{formatPhone(item.number)} · {getPlan(item.planId).name}</small>
                </span>
                <span className="row-right">
                  {item.id === activeId && <span className="active-tag static">{t('more.selected')}</span>}
                </span>
              </button>
            ))}
          </div>

          <SectionHeader title={t('more.shortcuts')} />
          <div className="card list">
            <NavRow
              icon="gift"
              tint={2}
              title={t('more.rewards')}
              sub={t('common.pointsCount', { n: formatNumber(account.points) })}
              onClick={() => push({ name: "rewards" })}
            />
            <NavRow
              icon="bell"
              tint={3}
              title={t('more.notifications')}
              onClick={() => push({ name: "notifications" })}
            />
            <NavRow
              icon="headset"
              tint={5}
              title={t('more.support')}
              onClick={() => push({ name: "service", id: "support" })}
            />
          </div>
        </div>

        <div className="col">
          <SectionHeader title={t('more.preferences')} />
          <div className="card list">
            <div className="row stackrow">
              <span className="ic t1">
                <Icon name="palette" size={20} />
              </span>
              <span className="row-main">
                <strong>{t('more.appearance')}</strong>
              </span>
              <Segmented
                label={t('more.appearance')}
                value={theme}
                options={themeOptions.map((option) => ({ ...option, label: pick(option.label, lang) }))}
                onChange={setTheme}
              />
            </div>
            <div className="row">
              <span className="ic t4">
                <Icon name="tag" size={20} />
              </span>
              <span className="row-main">
                <strong>{t('more.offerAlerts')}</strong>
              </span>
              <Toggle
                on={offerAlerts}
                onChange={setOfferAlerts}
                label={t('more.offerAlerts')}
              />
            </div>
            <div className="row">
              <span className="ic t6">
                <Icon name="receipt" size={20} />
              </span>
              <span className="row-main">
                <strong>{t('more.billReminders')}</strong>
              </span>
              <Toggle
                on={billReminders}
                onChange={setBillReminders}
                label={t('more.billReminders')}
              />
            </div>
          </div>

          <SectionHeader title={t('more.aboutTitle')} />
          <div className="card about">
            <p>{t('more.aboutBody')}</p>
            {confirming ? (
              <div className="inline-confirm" role="alert">
                <span>{t('more.resetQuestion')}</span>
                <button className="btn btn-soft btn-sm" type="button" onClick={() => setConfirming(false)}>
                  {t('more.keep')}
                </button>
                <button className="btn btn-primary btn-sm" type="button" onClick={resetDemo}>
                  {t('more.reset')}
                </button>
              </div>
            ) : (
              <button className="btn btn-soft btn-sm" type="button" onClick={() => setConfirming(true)}>
                <Icon name="refresh" size={16} />
                {t('more.resetData')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
