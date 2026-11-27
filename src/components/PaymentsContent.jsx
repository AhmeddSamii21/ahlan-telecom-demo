import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Empty from './Empty.jsx'
import Toggle from './Toggle.jsx'
import TxRow from './TxRow.jsx'
import { historyFilters } from '../data/historyFilters.js'
import { useApp } from '../state/AppContext.jsx'
import { formatBalance, formatPhone } from '../utils/format.js'

export default function PaymentsContent() {
  const { account, openRecharge, push, setAutoRecharge } = useApp()
  const [filter, setFilter] = useState('all')
  const activeFilter = historyFilters.find((item) => item.id === filter)
  const transactions = account.tx.filter((tx) => activeFilter.kinds.includes(tx.kind))

  return (
    <div className="stack">
      <div className="desk-cols cols-380">
        <div className="col">
          <section className="wallet card">
            <div>
              <small>Line balance, {formatPhone(account.number)}</small>
              <b>EGP {formatBalance(account.balance)}</b>
            </div>
            <button className="btn btn-primary btn-sm" type="button" onClick={openRecharge}>
              <Icon name="plus" size={16} />
              Recharge
            </button>
          </section>

          <p className="note">
            <Icon name="shield" size={18} />
            <span> Demo wallet. No card details are asked for and nothing reaches a real account.</span>
          </p>

          <div className="quick4">
            <button type="button" onClick={openRecharge}>
              <i className="ic t1">
                <Icon name="wallet" size={20} />
              </i>
              <span>Recharge</span>
            </button>
            <button type="button" onClick={() => push({ name: "service", id: "utilities" })}>
              <i className="ic t4">
                <Icon name="bolt" size={20} />
              </i>
              <span>Pay bills</span>
            </button>
            <button type="button" onClick={() => push({ name: "rewards" })}>
              <i className="ic t2">
                <Icon name="gift" size={20} />
              </i>
              <span>Rewards</span>
            </button>
            <button type="button" onClick={() => push({ name: "cart" })}>
              <i className="ic t3">
                <Icon name="cart" size={20} />
              </i>
              <span>Cart</span>
            </button>
          </div>

          <div className="card list">
            <div className="row">
              <span className="ic t6">
                <Icon name="refresh" size={20} />
              </span>
              <span className="row-main">
                <strong>Auto-recharge</strong>
                <small>Add EGP 100 when balance drops under EGP 20 (demo)</small>
              </span>
              <Toggle
                on={account.autoRecharge}
                onChange={setAutoRecharge}
                label="Auto-recharge"
              />
            </div>
          </div>
        </div>

        <div className="col">
          <div className="sub-h">
            <h3>History</h3>
          </div>

          <div className="chips-scroll" role="tablist" aria-label="History filter">
            {historyFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={'fchip' + (filter === item.id ? ' on' : '')}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {transactions.length > 0 ? (
            <ul className="card list">
              {transactions.map((tx) => (
                <TxRow key={tx.id} tx={tx} />
              ))}
            </ul>
          ) : (
            <Empty
              icon="receipt"
              title="Nothing here yet"
              body="Transactions in this category will appear once you make one."
            />
          )}
        </div>
      </div>
    </div>
  )
}
