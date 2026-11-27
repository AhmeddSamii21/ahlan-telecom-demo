import { Icon } from './Icon.jsx'

export default function NavRow({ icon, tint, title, sub, onClick }) {
  return (
    <button className="row" type="button" onClick={onClick}>
      <span className={'ic t' + tint}>
        <Icon name={icon} size={20} />
      </span>
      <span className="row-main">
        <strong>{title}</strong>
        {sub && <small>{sub}</small>}
      </span>
      <span className="row-right">
        <Icon name="chev-r" size={18} />
      </span>
    </button>
  )
}
