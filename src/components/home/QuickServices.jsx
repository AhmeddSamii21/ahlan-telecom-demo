import { Icon } from '../Icon.jsx'
import { serviceCategories } from '../../data/serviceCategories.js'
import { useApp } from '../../state/AppContext.jsx'

export default function QuickServices() {
  const { push } = useApp()

  return (
    <section className="bubbles">
      {serviceCategories.map((service) => (
        <button
          className="bubble"
          type="button"
          key={service.id}
          onClick={() => push({ name: "service", id: service.id })}
        >
          <i className={'t' + service.tint}>
            <Icon name={service.icon} size={26} />
          </i>
          <span>{service.label}</span>
        </button>
      ))}
    </section>
  )
}
