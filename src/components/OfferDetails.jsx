import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { useApp } from '../state/AppContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function OfferDetails({ offer }) {
  const { account, pop, activateOffer } = useApp()
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (!offer) {
    return (
      <Page title="Offer" onBack={pop}>
        <Empty
          icon="tag"
          title="Offer not found"
          body="This offer is no longer available."
        />
      </Page>
    )
  }

  const active = account.offers.includes(offer.id)

  return (
    <Page title="Offer details" onBack={pop}>
      <div className="desk-cols cols-half offer-layout">
        <div className="col">
          <section className="offer-hero">
            <span className="off-ring" />
            <span className="chip-cat">{offer.cat}</span>
            <h2>{offer.title}</h2>
            <b>{offer.short}</b>
            <small>Valid {offer.validity.toLowerCase()}</small>
          </section>
        </div>

        <div className="col">
          <p className="lead">{offer.desc}</p>

          <ul className="card list perks">
            {offer.perks.map((perk) => (
              <li className="row" key={perk}>
                <span className="ic t6">
                  <Icon name="check" size={18} />
                </span>
                <span className="row-main">
                  <strong>{perk}</strong>
                </span>
              </li>
            ))}
          </ul>

          <p className="note">
            <Icon name="info" size={18} />
            <span> Demo price. Nothing is charged outside this app.</span>
          </p>

          <div className="sticky-cta">
            <div>
              <small>Price</small>
              <b>{formatEGP(offer.price)}</b>
            </div>
            <button
              className="btn btn-primary btn-lg"
              type="button"
              disabled={active}
              onClick={() => setConfirmOpen(true)}
            >
              {active ? 'Already active' : 'Activate offer'}
            </button>
          </div>
        </div>
      </div>

      {confirmOpen && (
        <ConfirmSheet
          title="Activate offer"
          rows={[
            ['Offer', offer.title],
            ['Price', formatEGP(offer.price)],
            ['Valid', offer.validity]
          ]}
          cost={offer.price}
          confirmLabel={`Pay ${formatEGP(offer.price)}`}
          note="Paid from your line balance. Simulation only."
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => {
            if (activateOffer(offer.id)) setConfirmOpen(false)
          }}
        />
      )}
    </Page>
  )
}
