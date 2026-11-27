import { useState } from 'react'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import SectionHeader from './SectionHeader.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { Icon } from './Icon.jsx'
import { useApp } from '../state/AppContext.jsx'
import { plans } from '../data/plans.js'
import { offers } from '../data/offers.js'
import { entertainment } from '../data/entertainment.js'
import { formatNumber } from '../utils/format.js'

export default function PlanPage() {
  const { account, getPlan, pop, push, changePlan } = useApp()
  const [chosenId, setChosenId] = useState(null)
  const plan = getPlan(account.planId)
  const chosen = plans.find((item) => item.id === chosenId)
  const addOns = [
    ...account.offers.map((id) => offers.find((offer) => offer.id === id)?.title),
    ...account.subs.map((id) => entertainment.find((item) => item.id === id)?.title)
  ].filter(Boolean)

  return (
    <Page title="Manage plan" onBack={pop}>
      <div className="desk-cols plan-layout">
        <div className="plan-intro">
          <section className="plan-card">
            <span className="bub b1" />
            <span className="bub b2" />
            <small>Current plan</small>
            <h2>{plan.name}</h2>
            <p>{plan.fee === 0 ? 'No monthly fee' : 'EGP ' + plan.fee + ' per month'} · Renews {account.renews}</p>
            <ul>
              {plan.perks.map((perk) => (
                <li key={perk}>
                  <Icon name="check" size={16} />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="plan-switch">
          <SectionHeader title="Switch plan" badge="Demo" />
          <div className="stack tight plan-options">
            {plans.map((item) => {
              const current = item.id === account.planId
              return (
                <section className={'card plan-opt' + (current ? ' cur' : '')} key={item.id}>
                  <div className="plan-opt-top">
                    <div>
                      <strong>{item.name}</strong>
                      <small>{item.blurb}</small>
                    </div>
                    <b>{item.fee === 0 ? 'Pay as you go' : 'EGP ' + item.fee}</b>
                  </div>
                  <div className="plan-stats">
                    <span>{item.data} GB</span>
                    <span>{formatNumber(item.minutes)} min</span>
                    <span>{item.sms} SMS</span>
                  </div>
                  {current ? (
                    <span className="active-tag static">Current plan</span>
                  ) : (
                    <button
                      className="btn btn-soft btn-sm self"
                      type="button"
                      onClick={() => setChosenId(item.id)}
                    >
                      Switch to {item.name}
                    </button>
                  )}
                </section>
              )
            })}
          </div>
        </div>

        <div className="plan-addons">
          <SectionHeader title="Active add-ons" />
          {addOns.length === 0 ? (
            <Empty
              icon="tag"
              title="No add-ons yet"
              body="Offers and subscriptions you activate will be listed here."
              action={
                <button
                  className="btn btn-soft btn-sm"
                  type="button"
                  onClick={() => push({ name: 'service', id: 'entertainment' })}
                >
                  Browse entertainment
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
                    <small>Active</small>
                  </span>
                </li>
              ))}
            </div>
          )}
        </div>
      </div>

      {chosen && (
        <ConfirmSheet
          title="Change plan"
          rows={[
            ['From', plan.name],
            ['To', chosen.name],
            ['Monthly fee', chosen.fee === 0 ? 'None' : 'EGP ' + chosen.fee]
          ]}
          cost={0}
          confirmLabel="Switch plan"
          note="Demo only. The fee would be billed at your next renewal."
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
