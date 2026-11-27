import { Icon } from '../Icon.jsx'
import SectionHeader from '../SectionHeader.jsx'
import { offers } from '../../data/offers.js'
import { useApp } from '../../state/AppContext.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'
import { formatEGP } from '../../utils/format.js'

export default function OffersSection() {
  const { account, push, goOffers } = useApp()
  const { t, lang, pick } = useLang()
  const isActive = (offer) => account.offers.includes(offer.id)
  const title = (offer) => pick(offer.title, lang)
  const short = (offer) => pick(offer.short, lang)
  const category = (offer) => pick(offer.cat, lang)

  const OfferContent = ({ offer }) => (
    <>
      <span className="chip-cat">{category(offer)}</span>
      <strong className="off-title">{title(offer)}</strong>
      <span className="off-short">{short(offer)}</span>
      <span className="off-price">
        {formatEGP(offer.price)} <small>{t('home.demoPrice')}</small>
      </span>
    </>
  )

  return (
    <section className="offers-section">
      <SectionHeader
        title={t('home.offersForYou')}
        badge={t('common.demo')}
        action={t('home.exploreOffers')}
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
          {isActive(offers[0]) && <span className="active-tag">{t('common.active')}</span>}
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
              {isActive(offer) && <span className="active-tag">{t('common.active')}</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
