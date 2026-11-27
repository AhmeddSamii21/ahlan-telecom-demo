import { Icon } from '../Icon.jsx'
import { serviceCategories } from '../../data/serviceCategories.js'
import { useApp } from '../../state/AppContext.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function QuickServices() {
  const { push } = useApp()
  const { lang, t, pick } = useLang()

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
          <span>{t(`service.${service.id}`, {}, pick(service.label, lang))}</span>
        </button>
      ))}
    </section>
  )
}
