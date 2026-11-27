import { Icon } from './Icon.jsx'
import { useApp } from '../state/AppContext.jsx'
import { formatPhone } from '../utils/format.js'

export default function Header() {
  const { account, name, letter, unread, cartCount, push } = useApp()

  return (
    <header className="hdr gut">
      <div className="avatar">{letter}</div>
      <div className="hdr-id">
        <h1>{name}</h1>
        <div className="numbtn">
          <span>{formatPhone(account.number)}</span>
        </div>
      </div>
      <div className="hdr-actions">
        <button
          className="ibtn"
          type="button"
          aria-label="Search"
          onClick={() => push({ name: "search" })}
        >
          <Icon name="search" />
        </button>
        <button
          className="ibtn"
          type="button"
          aria-label={"Cart, " + cartCount + " item" + (cartCount === 1 ? "" : "s")}
          onClick={() => push({ name: "cart" })}
        >
          <Icon name="cart" />
          {cartCount > 0 && <span className="badge" aria-hidden="true">{cartCount}</span>}
        </button>
        <button
          className="ibtn"
          type="button"
          aria-label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
          onClick={() => push({ name: 'notifications' })}
        >
          <Icon name="bell" />
          {unread > 0 && <span className="dotbadge" aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
