import { useState } from 'react'
import { Icon } from '../components/Icon.jsx'
import NavRow from '../components/NavRow.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Segmented from '../components/Segmented.jsx'
import Toggle from '../components/Toggle.jsx'
import { useApp } from '../state/AppContext.jsx'
import { formatNumber, formatPhone } from '../utils/format.js'

const themeOptions = [
  { id: 'system', label: 'Auto' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' }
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
  const [offerAlerts, setOfferAlerts] = useState(true)
  const [billReminders, setBillReminders] = useState(true)
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">More</h1>

      <div className="desk-cols cols-half">
        <div className="col">
          <section className="card profile">
            <span className="avatar lg">{letter}</span>
            <div>
              <strong>{name}</strong>
              <small>{account.label}, {formatPhone(account.number)}</small>
            </div>
          </section>

          <SectionHeader title="My lines" />
          <div className="card list" role="radiogroup" aria-label="Switch line">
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
                  <strong>{item.label}</strong>
                  <small>{formatPhone(item.number)} · {getPlan(item.planId).name}</small>
                </span>
                <span className="row-right">
                  {item.id === activeId && <span className="active-tag static">Selected</span>}
                </span>
              </button>
            ))}
          </div>

          <SectionHeader title="Shortcuts" />
          <div className="card list">
            <NavRow
              icon="gift"
              tint={2}
              title="Rewards"
              sub={`${formatNumber(account.points)} points`}
              onClick={() => push({ name: "rewards" })}
            />
            <NavRow
              icon="bell"
              tint={3}
              title="Notifications"
              onClick={() => push({ name: "notifications" })}
            />
            <NavRow
              icon="headset"
              tint={5}
              title="Help and support"
              onClick={() => push({ name: "service", id: "support" })}
            />
          </div>
        </div>

        <div className="col">
          <SectionHeader title="Preferences" />
          <div className="card list">
            <div className="row stackrow">
              <span className="ic t1">
                <Icon name="palette" size={20} />
              </span>
              <span className="row-main">
                <strong>Appearance</strong>
              </span>
              <Segmented
                label="Appearance"
                value={theme}
                options={themeOptions}
                onChange={setTheme}
              />
            </div>
            <div className="row">
              <span className="ic t4">
                <Icon name="tag" size={20} />
              </span>
              <span className="row-main">
                <strong>Offer alerts</strong>
              </span>
              <Toggle
                on={offerAlerts}
                onChange={setOfferAlerts}
                label="Offer alerts"
              />
            </div>
            <div className="row">
              <span className="ic t6">
                <Icon name="receipt" size={20} />
              </span>
              <span className="row-main">
                <strong>Bill reminders</strong>
              </span>
              <Toggle
                on={billReminders}
                onChange={setBillReminders}
                label="Bill reminders"
              />
            </div>
          </div>

          <SectionHeader title="About this demo" />
          <div className="card about">
            <p>
              This is a design prototype with fictional people, numbers, offers and prices.
              Recharges, bills and purchases are simulated on your device and never reach a
              telecom account. It is not affiliated with any real telecom operator.
            </p>
            {confirming ? (
              <div className="inline-confirm" role="alert">
                <span>Reset all demo data?</span>
                <button className="btn btn-soft btn-sm" type="button" onClick={() => setConfirming(false)}>
                  Keep
                </button>
                <button className="btn btn-primary btn-sm" type="button" onClick={resetDemo}>
                  Reset
                </button>
              </div>
            ) : (
              <button className="btn btn-soft btn-sm" type="button" onClick={() => setConfirming(true)}>
                <Icon name="refresh" size={16} />
                Reset demo data
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
