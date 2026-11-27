import { Icon } from '../Icon.jsx'
import SectionHeader from '../SectionHeader.jsx'
import { offers } from '../../data/offers.js'
import { useApp } from '../../state/AppContext.jsx'
import { formatEGP } from '../../utils/format.js'

function OfferContent({ offer }) {
  return (
    <>
      <span className="chip-cat">{offer.cat}</span>
      <strong className="off-title">{offer.title}</strong>
      <span className="off-short">{offer.short}</span>
      <span className="off-price">
        {formatEGP(offer.price)} <small>demo price</small>
      </span>
    </>
  )
}

export default function OffersSection() {
  const { account, push, goOffers } = useApp()
  const isActive = (offer) => account.offers.includes(offer.id)

  return (
    <section className="offers-section">
      <SectionHeader
        title="Offers for you"
        badge="Demo"
        action="Explore offers"
        onAction={() => goOffers('All')}
      />
      <div className="offers">
        <button
          className="off off-wide"
          type="button"
          onClick={() => push({ name: 'offer', id: offers[0].id })}
        >
          <span className="off-ring" />
          <div className="off-body">
            <OfferContent offer={offers[0]} />
          </div>
          <span className="off-go">
            <Icon name="arrow-r" size={18} />
          </span>
          {isActive(offers[0]) && <span className="active-tag">Active</span>}
        </button>
        <div className="off-pair">
          {offers.slice(1, 3).map((offer, index) => (
            <button
              className={'off off-' + (index === 0 ? 'a' : 'b')}
              type="button"
              key={offer.id}
              onClick={() => push({ name: 'offer', id: offer.id })}
            >
              <div className="off-body">
                <OfferContent offer={offer} />
              </div>
              {isActive(offer) && <span className="active-tag">Active</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
