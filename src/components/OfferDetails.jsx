import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function OfferDetails({ offer }) {
  const { account, pop, activateOffer } = useApp()
  const { lang, t, pick } = useLang()
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (!offer) {
    return (
      <Page title={t('offers.missingTitle')} onBack={pop}>
        <Empty
          icon="tag"
          title={t('offers.notFoundTitle')}
          body={t('offers.notFoundBody')}
        />
      </Page>
    )
  }

  const active = account.offers.includes(offer.id)

  return (
    <Page title={t('offers.detailsTitle')} onBack={pop}>
      <div className="desk-cols cols-half offer-layout">
        <div className="col">
          <section className="offer-hero">
            <span className="off-ring" />
            <span className="chip-cat">{pick(offer.cat, lang)}</span>
            <h2>{pick(offer.title, lang)}</h2>
            <b>{pick(offer.short, lang)}</b>
            <small>{t('offers.valid', { validity: pick(offer.validity, lang) })}</small>
          </section>
        </div>

        <div className="col">
          <p className="lead">{pick(offer.desc, lang)}</p>

          <ul className="card list perks">
            {offer.perks.map((perk) => (
              <li className="row" key={perk.en}>
                <span className="ic t6">
                  <Icon name="check" size={18} />
                </span>
                <span className="row-main">
                  <strong>{pick(perk, lang)}</strong>
                </span>
              </li>
            ))}
          </ul>

          <p className="note">
            <Icon name="info" size={18} />
            <span> {t('offers.demoNote')}</span>
          </p>

          <div className="sticky-cta">
            <div>
              <small>{t('offers.price')}</small>
              <b>{formatEGP(offer.price)}</b>
            </div>
            <button
              className="btn btn-primary btn-lg"
              type="button"
              disabled={active}
              onClick={() => setConfirmOpen(true)}
            >
              {active ? t('offers.alreadyActive') : t('offers.activate')}
            </button>
          </div>
        </div>
      </div>

      {confirmOpen && (
        <ConfirmSheet
          title={t('offers.confirmTitle')}
          rows={[
            [t('offers.labelOffer'), pick(offer.title, lang)],
            [t('offers.price'), formatEGP(offer.price)],
            [t('offers.labelValid'), pick(offer.validity, lang)]
          ]}
          cost={offer.price}
          confirmLabel={t('offers.pay', { amount: formatEGP(offer.price) })}
          note={t('offers.confirmNote')}
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => {
            if (activateOffer(offer.id)) setConfirmOpen(false)
          }}
        />
      )}
    </Page>
  )
}
