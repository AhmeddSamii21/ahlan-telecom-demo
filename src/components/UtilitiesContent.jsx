import { useState } from 'react'
import { Icon } from './Icon.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { bills } from '../data/bills.js'
import { useApp } from '../state/AppContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function UtilitiesContent() {
  const { account, payBill } = useApp()
  const [chosenId, setChosenId] = useState(null)
  const chosen = bills.find((item) => item.id === chosenId)

  return (
    <div className="stack">
      <p className="note">
        <Icon name="info" size={18} />
        <span> Demo bills. Paying deducts from your line balance in this app only.</span>
      </p>

      <ul className="card list">
        {bills.map((bill) => {
          const paid = account.paidBills.includes(bill.id)
          return (
            <li className="row" key={bill.id}>
              <span className="ic t4">
                <Icon name={bill.icon} size={20} />
              </span>
              <span className="row-main">
                <strong>{bill.title}</strong>
                <small>{bill.sub} · {paid ? 'Paid' : bill.due}</small>
              </span>
              {paid ? (
                <span className="active-tag static">Paid</span>
              ) : (
                <button
                  className="btn btn-primary btn-sm"
                  type="button"
                  aria-label={"Pay " + bill.title + " bill, " + formatEGP(bill.amount)}
                  onClick={() => setChosenId(bill.id)}
                >
                  {formatEGP(bill.amount)}
                </button>
              )}
            </li>
          )
        })}
      </ul>

      {chosen && (
        <ConfirmSheet
          title={"Pay " + chosen.title.toLowerCase() + " bill"}
          rows={[
            ["Account", chosen.sub],
            ["Amount", formatEGP(chosen.amount)],
            ["Pay with", "Line balance (demo)"]
          ]}
          cost={chosen.amount}
          confirmLabel={"Pay " + formatEGP(chosen.amount)}
          onConfirm={() => {
            if (payBill(chosen.id)) setChosenId(null)
          }}
          onClose={() => setChosenId(null)}
        />
      )}
    </div>
  )
}
