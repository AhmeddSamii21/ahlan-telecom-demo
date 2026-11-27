import { Icon } from './Icon.jsx'

export default function SectionHeader({ title, badge, action, onAction }) {
  return (
    <div className="sec-h">
      <h2>
        {title}
        {badge && <span className="demo-chip">{badge}</span>}
      </h2>
      {action && (
        <button className="link" type="button" onClick={onAction}>
          {action}
          <Icon name="chev-r" size={16} />
        </button>
      )}
    </div>
  )
}
