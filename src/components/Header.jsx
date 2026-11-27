import { Icon } from './Icon.jsx'
import LanguageButton from './LanguageButton.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatPhone } from '../utils/format.js'

export default function Header() {
  const { account, name, letter, unread, cartCount, push } = useApp()
  const { t } = useLang()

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
          aria-label={t('header.search')}
          onClick={() => push({ name: "search" })}
        >
          <Icon name="search" />
        </button>
        <button
          className="ibtn"
          type="button"
          aria-label={t(cartCount === 1 ? 'header.cartOne' : 'header.cartMany', { count: cartCount })}
          onClick={() => push({ name: "cart" })}
        >
          <Icon name="cart" />
          {cartCount > 0 && <span className="badge" aria-hidden="true">{cartCount}</span>}
        </button>
        <button
          className="ibtn"
          type="button"
          aria-label={unread > 0
            ? t('header.notificationsUnread', { count: unread })
            : t('header.notifications')}
          onClick={() => push({ name: 'notifications' })}
        >
          <Icon name="bell" />
          {unread > 0 && <span className="dotbadge" aria-hidden="true" />}
        </button>
        <LanguageButton />
      </div>
    </header>
  )
}
