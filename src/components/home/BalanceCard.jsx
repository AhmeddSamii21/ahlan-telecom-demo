import { Icon } from '../Icon.jsx'
import { useApp } from '../../state/AppContext.jsx'
import { formatBalance } from '../../utils/format.js'

export default function BalanceCard() {
  const { account, hide, toggleHide, getPlan, openRecharge, push } = useApp()

  return (
    <section className="bal">
      <span className="bub b1" />
      <span className="bub b2" />
      <span className="bub b3" />

      <div className="bal-top">
        <h2 className="bal-plan">{getPlan(account.planId).name}</h2>
        <div className="chips">
          <span className="chip">
            <i className="dot" />Active
          </span>
          <span className="chip">Renews {account.renews}</span>
        </div>
        <button
          className="ibtn ghost"
          type="button"
          aria-pressed={hide}
          aria-label={hide ? 'Show balance' : 'Hide balance'}
          onClick={toggleHide}
        >
          <Icon name={hide ? 'eye-off' : 'eye'} />
        </button>
      </div>

      <div className="bal-amt" aria-live="polite">
        <small>Available balance</small>
        <div>
          <span className="cur">EGP</span>
          <b data-testid="balance">{hide ? '••••' : formatBalance(account.balance)}</b>
        </div>
      </div>

      <button className="btn btn-white btn-lg" type="button" onClick={openRecharge}>
        <Icon name="plus" />
        Recharge
      </button>

      <div className="bal-sec">
        <button className="btn btn-glass" type="button" onClick={() => push({ name: 'usage' })}>
          <Icon name="chart" />
          Usage
        </button>
        <button className="btn btn-glass" type="button" onClick={() => push({ name: 'plan' })}>
          <Icon name="sliders" />
          Manage plan
        </button>
      </div>
    </section>
  )
}
