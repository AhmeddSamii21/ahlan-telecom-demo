import { useState } from 'react'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import SectionHeader from './SectionHeader.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { Icon } from './Icon.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { plans } from '../data/plans.js'
import { offers } from '../data/offers.js'
import { entertainment } from '../data/entertainment.js'
import { formatEGP, formatNumber } from '../utils/format.js'

export default function PlanPage() {
  const { account, getPlan, pop, push, changePlan } = useApp()
  const { lang, t, pick } = useLang()
  const [chosenId, setChosenId] = useState(null)
  const plan = getPlan(account.planId)
  const chosen = plans.find((item) => item.id === chosenId)
  const addOns = [
    ...account.offers.map((id) => pick(offers.find((offer) => offer.id === id)?.title, lang)),
    ...account.subs.map((id) => pick(entertainment.find((item) => item.id === id)?.title, lang))
  ].filter(Boolean)

  return (
    <Page title={t('plan.title')} onBack={pop}>
      <div className="desk-cols plan-layout">
        <div className="plan-intro">
          <section className="plan-card">
            <span className="bub b1" />
            <span className="bub b2" />
            <small>{t('plan.current')}</small>
            <h2>{plan.name}</h2>
            <p>
              {plan.fee === 0
                ? t('plan.noMonthlyFee')
                : t('plan.monthlyFee', { fee: formatNumber(plan.fee) })}
              {' · '}{t('usage.renews', { date: pick(account.renews, lang) })}
            </p>
            <ul>
              {plan.perks.map((perk) => (
                <li key={perk.en}>
                  <Icon name="check" size={16} />
                  <span>{pick(perk, lang)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="plan-switch">
          <SectionHeader title={t('plan.switchTitle')} badge={t('common.demo')} />
          <div className="stack tight plan-options">
            {plans.map((item) => {
              const current = item.id === account.planId
              return (
                <section className={'card plan-opt' + (current ? ' cur' : '')} key={item.id}>
                  <div className="plan-opt-top">
                    <div>
                      <strong>{item.name}</strong>
                      <small>{pick(item.blurb, lang)}</small>
                    </div>
                    <b>{item.fee === 0 ? t('plan.payAsYouGo') : formatEGP(item.fee)}</b>
                  </div>
                  <div className="plan-stats">
                    <span>{t('plan.stat', { n: item.data, unit: t('common.gb') })}</span>
                    <span>{t('plan.stat', { n: formatNumber(item.minutes), unit: t('common.min') })}</span>
                    <span>{t('plan.stat', { n: item.sms, unit: t('common.sms') })}</span>
                  </div>
                  {current ? (
                    <span className="active-tag static">{t('plan.current')}</span>
                  ) : (
                    <button
                      className="btn btn-soft btn-sm self"
                      type="button"
                      onClick={() => setChosenId(item.id)}
                    >
                      {t('plan.switchTo', { name: item.name })}
                    </button>
                  )}
                </section>
              )
            })}
          </div>
        </div>

        <div className="plan-addons">
          <SectionHeader title={t('plan.addonsTitle')} />
          {addOns.length === 0 ? (
            <Empty
              icon="tag"
              title={t('plan.noAddonsTitle')}
              body={t('plan.noAddonsBody')}
              action={
                <button
                  className="btn btn-soft btn-sm"
                  type="button"
                  onClick={() => push({ name: 'service', id: 'entertainment' })}
                >
                  {t('plan.browseEntertainment')}
                </button>
              }
            />
          ) : (
            <div className="card list">
              {addOns.map((title, i) => (
                <li className="row" key={title + i}>
                  <span className="ic t6"><Icon name="check" size={18} /></span>
                  <span className="row-main">
                    <strong>{title}</strong>
                    <small>{t('common.active')}</small>
                  </span>
                </li>
              ))}
            </div>
          )}
        </div>
      </div>

      {chosen && (
        <ConfirmSheet
          title={t('plan.changeTitle')}
          rows={[
            [t('plan.from'), plan.name],
            [t('plan.to'), chosen.name],
            [t('plan.monthlyFeeLabel'), chosen.fee === 0 ? t('plan.none') : formatEGP(chosen.fee)]
          ]}
          cost={0}
          confirmLabel={t('plan.confirmLabel')}
          note={t('plan.confirmNote')}
          onClose={() => setChosenId(null)}
          onConfirm={() => {
            changePlan(chosenId)
            setChosenId(null)
          }}
        />
      )}
    </Page>
  )
}
