import { Icon } from '../components/Icon.jsx'
import Empty from '../components/Empty.jsx'
import OfferRow from '../components/OfferRow.jsx'
import { offers } from '../data/offers.js'
import { offerCategories } from '../data/offerCategories.js'
import { useApp } from '../state/AppContext.jsx'

export default function Offers() {
  const { offerCat, setOfferCat } = useApp()
  const visible = offerCat === 'All'
    ? offers
    : offers.filter((offer) => offer.cat === offerCat)

  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">Offers</h1>
      <p className="note">
        <Icon name="info" size={18} />
        <span> All offers and prices are demo data. Activating one only changes the balance in this app.</span>
      </p>
      <div className="chips-scroll" role="tablist" aria-label="Offer categories">
        {offerCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={offerCat === cat}
            className={'fchip' + (offerCat === cat ? ' on' : '')}
            onClick={() => setOfferCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <div className="stack tight offer-grid">
          {visible.map((offer) => (
            <OfferRow key={offer.id} offer={offer} />
          ))}
        </div>
      ) : (
        <Empty
          icon="tag"
          title="No offers here yet"
          body="Try another category."
          action={(
            <button
              className="btn btn-soft btn-sm"
              type="button"
              onClick={() => setOfferCat('All')}
            >
              Show all
            </button>
          )}
        />
      )}
    </div>
  )
}
