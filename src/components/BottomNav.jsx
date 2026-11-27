import { Icon } from './Icon.jsx'
import { navTabs } from '../data/navTabs.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function BottomNav({ activeId, onSelect }) {
  const { lang, pick } = useLang()

  return (
    <nav className="nav-wrap">
      <div className="nav">
        {navTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-current={tab.id === activeId ? 'page' : undefined}
            onClick={() => onSelect(tab.id)}
          >
            <span className="ni">
              <Icon name={tab.icon} />
            </span>
            {pick(tab.label, lang)}
          </button>
        ))}
      </div>
    </nav>
  )
}
