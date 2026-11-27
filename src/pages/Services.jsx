import { Icon } from '../components/Icon.jsx'
import NavRow from '../components/NavRow.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { serviceCategories } from '../data/serviceCategories.js'
import { useApp } from '../state/AppContext.jsx'

export default function Services() {
  const { push } = useApp()

  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">Services</h1>

      <div className="svc-grid">
        {serviceCategories.map((service) => (
          <button
            key={service.id}
            className="svc"
            type="button"
            onClick={() => push({ name: "service", id: service.id })}
          >
            <i className={'ic lg t' + service.tint}>
              <Icon name={service.icon} size={24} />
            </i>
            <strong>{service.label}</strong>
            <small>{service.blurb}</small>
          </button>
        ))}
        <button className="svc" type="button" onClick={() => push({ name: "rewards" })}>
          <i className="ic lg t6">
            <Icon name="gift" size={24} />
          </i>
          <strong>Rewards</strong>
          <small>Redeem your points</small>
        </button>
      </div>

      <SectionHeader title="My line" />
      <div className="card list">
        <NavRow
          icon="chart"
          tint={1}
          title="Usage and balance"
          sub="Data, minutes and SMS"
          onClick={() => push({ name: "usage" })}
        />
        <NavRow
          icon="sliders"
          tint={2}
          title="Manage plan"
          sub="Switch or review your plan"
          onClick={() => push({ name: "plan" })}
        />
        <NavRow
          icon="bell"
          tint={3}
          title="Notifications"
          sub="Alerts and reminders"
          onClick={() => push({ name: "notifications" })}
        />
      </div>
    </div>
  )
}
