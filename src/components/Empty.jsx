import { Icon } from './Icon.jsx'

export default function Empty({ icon, title, body, action }) {
  return (
    <div className="empty">
      <div className="empty-ic">
        <Icon name={icon} size={26} />
      </div>
      <strong>{title}</strong>
      <p>{body}</p>
      {action}
    </div>
  )
}
