import { Icon } from './Icon.jsx'
import { useApp } from '../state/AppContext.jsx'
import { formatEGP } from '../utils/format.js'

const byCategory = {
  Data: { icon: 'data', tint: 1 },
  Voice: { icon: 'phone', tint: 2 },
  Entertainment: { icon: 'play', tint: 3 },
  Roaming: { icon: 'globe', tint: 4 }
}

export default function OfferRow({ offer }) {
  const { account, push } = useApp()
  const { icon, tint } = byCategory[offer.cat]
  const active = account.offers.includes(offer.id)

  return (
    <button
      className="offer-row"
      type="button"
      onClick={() => push({ name: 'offer', id: offer.id })}
    >
      <i className={`ic lg t${tint}`}>
        <Icon name={icon} size={24} />
      </i>
      <span className="row-main">
        <strong>{offer.title}</strong>
        <small>{offer.short} · {offer.validity}</small>
      </span>
      <span className="offer-price">
        <b>{formatEGP(offer.price)}</b>
        {active ? <em>Active</em> : <small>demo</small>}
      </span>
    </button>
  )
}
