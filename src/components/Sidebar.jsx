import { Icon } from './Icon.jsx'
import LanguageButton from './LanguageButton.jsx'
import { navTabs } from '../data/navTabs.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Sidebar({ activeId, onSelect }) {
  const { lang, pick } = useLang()

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-brand">Ahlan</div>
        <LanguageButton />
      </div>
      <nav className="sidebar-nav">
        {navTabs.map((tab) => (
          <button
            key={tab.id}
            className="side-tab"
            type="button"
            aria-current={tab.id === activeId ? 'page' : undefined}
            onClick={() => onSelect(tab.id)}
          >
            <Icon name={tab.icon} />
            {pick(tab.label, lang)}
          </button>
        ))}
      </nav>
    </aside>
  )
}
