import { Icon } from './Icon.jsx'
import { navTabs } from '../data/navTabs.js'

export default function Sidebar({ activeId, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">Ahlan</div>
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
            {tab.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
