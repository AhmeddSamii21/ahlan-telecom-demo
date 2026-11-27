import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import SectionHeader from './SectionHeader.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { useApp } from '../state/AppContext.jsx'
import { rewards } from '../data/rewards.js'
import { formatNumber } from '../utils/format.js'
import { getTierInfo } from '../utils/loyalty.js'

export default function RewardsPage() {
  const { account, pop, openRecharge, redeem } = useApp()
  const [chosen, setChosen] = useState(null)
  const { tier, next, toNext, pct } = getTierInfo(account.points)

  return (
    <Page title="Rewards" onBack={pop}>
      <div className="desk-cols reward-layout">
        <div className="reward-intro">
          <section className="loyal big" aria-label="Loyalty points">
            <span className="bub b1" />
            <span className="bub b2" />
            <span className="bub b3" />

            <span className="eyebrow">
              <Icon name="star" size={14} />
              {tier} member
            </span>
            <div className="loyal-pts">
              <b data-testid="points">{formatNumber(account.points)}</b>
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
          </section>

          <button className="earn card" type="button" onClick={openRecharge}>
            <span className="ic t6">
              <Icon name="plus" size={20} />
            </span>
            <span className="row-main">
              <strong>Earn 1 point per EGP</strong>
              <small>Every demo recharge adds points</small>
            </span>
            <Icon name="chev-r" size={18} />
          </button>
        </div>

        <div className="reward-details">
          <SectionHeader title="Redeem" />
          <ul className="card list">
            {rewards.map((reward) => {
              const enabled = account.points >= reward.cost
              return (
                <li className="row" key={reward.id}>
                  <span className="ic t2">
                    <Icon name={reward.icon} size={20} />
                  </span>
                  <span className="row-main">
                    <strong>{reward.title}</strong>
                    <small>{reward.sub}</small>
                  </span>
                  <button
                    className={'btn btn-sm' + (enabled ? ' btn-primary' : ' btn-soft')}
                    type="button"
                    disabled={!enabled}
                    aria-label={`Redeem ${reward.title} for ${reward.cost} points`}
                    onClick={() => setChosen(reward)}
                  >
                    {enabled
                      ? `${formatNumber(reward.cost)} pts`
                      : `Need ${formatNumber(reward.cost - account.points)}`}
                  </button>
                </li>
              )
            })}
          </ul>

          <SectionHeader title="My rewards" />
          {account.redeemed.length === 0 ? (
            <Empty
              icon="gift"
              title="Nothing redeemed yet"
              body="Vouchers you redeem show up here with their code."
            />
          ) : (
            <ul className="card list">
              {account.redeemed.map((item) => (
                <li className="row" key={item.id}>
                  <span className="ic t3">
                    <Icon name="ticket" size={20} />
                  </span>
                  <span className="row-main">
                    <strong>{item.title}</strong>
                    <small>{item.when}</small>
                  </span>
                  <code className="code">{item.code}</code>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {chosen && (
        <ConfirmSheet
          title="Redeem reward"
          rows={[
            ['Reward', chosen.title],
            ['Cost', `${formatNumber(chosen.cost)} pts`],
            ['Points after', `${formatNumber(account.points - chosen.cost)} pts`]
          ]}
          confirmLabel="Redeem"
          onClose={() => setChosen(null)}
          onConfirm={() => {
            redeem(chosen)
            setChosen(null)
          }}
        />
      )}
    </Page>
  )
}
