import { useState } from 'react'
import { Icon } from './Icon.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { entertainment } from '../data/entertainment.js'
import { useApp } from '../state/AppContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function EntertainmentContent() {
  const { account, subscribe, cancelSub } = useApp()
  const [chosenId, setChosenId] = useState(null)
  const chosen = entertainment.find((item) => item.id === chosenId)

  return (
    <div className="stack">
      <p className="note">
        <Icon name="info" size={18} />
        <span> Demo subscriptions with fictional services and prices.</span>
      </p>

      <div className="sub-list">
        {entertainment.map((item) => {
          const active = account.subs.includes(item.id)
          return (
            <section className="card sub-card" key={item.id}>
              <span className="ic lg t3">
                <Icon name={item.icon} size={24} />
              </span>
              <span className="row-main">
                <strong>{item.title}</strong>
                <small>{item.sub}</small>
                <small className="price">{formatEGP(item.price)} / month</small>
              </span>
              {active ? (
                <>
                  <button
                    className="btn btn-soft btn-sm"
                    type="button"
                    onClick={() => cancelSub(item.id)}
                  >
                    Cancel
                  </button>
                  <span className="active-tag">Active</span>
                </>
              ) : (
                <button
                  className="btn btn-primary btn-sm"
                  type="button"
                  onClick={() => setChosenId(item.id)}
                >
                  Subscribe
                </button>
              )}
            </section>
          )
        })}
      </div>

      {chosen && (
        <ConfirmSheet
          title="Subscribe"
          rows={[
            ["Service", chosen.title],
            ["Price", formatEGP(chosen.price) + " / month"],
            ["First charge", "Today"]
          ]}
          cost={chosen.price}
          confirmLabel={"Pay " + formatEGP(chosen.price)}
          note="Cancel anytime. Simulation only."
          onConfirm={() => {
            if (subscribe(chosen.id)) setChosenId(null)
          }}
          onClose={() => setChosenId(null)}
        />
      )}
    </div>
  )
}
