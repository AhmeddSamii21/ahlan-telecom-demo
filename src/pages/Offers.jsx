import { Icon } from '../components/Icon.jsx'
import Empty from '../components/Empty.jsx'
import OfferRow from '../components/OfferRow.jsx'
import { offers } from '../data/offers.js'
import { offerCategories } from '../data/offerCategories.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Offers() {
  const { offerCat, setOfferCat } = useApp()
  const { lang, t, pick } = useLang()
  const visible = offerCat === 'All'
    ? offers
    : offers.filter((offer) => pick(offer.cat, 'en') === offerCat)

  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">{t('offers.title')}</h1>
      <p className="note">
        <Icon name="info" size={18} />
        <span> {t('offers.note')}</span>
      </p>
      <div className="chips-scroll" role="tablist" aria-label={t('offers.categories')}>
        {offerCategories.map((cat) => {
          const id = pick(cat, 'en')
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={offerCat === id}
              className={'fchip' + (offerCat === id ? ' on' : '')}
              onClick={() => setOfferCat(id)}
            >
              {pick(cat, lang)}
            </button>
          )
        })}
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
          title={t('offers.emptyTitle')}
          body={t('offers.emptyBody')}
          action={(
            <button
              className="btn btn-soft btn-sm"
              type="button"
              onClick={() => setOfferCat('All')}
            >
              {t('offers.showAll')}
            </button>
          )}
        />
      )}
    </div>
  )
}
