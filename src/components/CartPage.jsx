import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { shopItems } from '../data/shopItems.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function CartPage() {
  const { cart, cartCount, cartTotal, pop, replace, setQty, checkout } = useApp()
  const { lang, t, pick } = useLang()
  const [showConfirm, setShowConfirm] = useState(false)
  const [placed, setPlaced] = useState(false)

  if (cart.length === 0) {
    return (
      <Page title={t('cart.title')} onBack={pop}>
        {placed ? (
          <Empty
            icon="check"
            title={t('cart.placedTitle')}
            body={t('cart.placedBody')}
            action={
              <button className="btn btn-soft btn-sm" type="button" onClick={pop}>
                {t('cart.backHome')}
              </button>
            }
          />
        ) : (
          <Empty
            icon="cart"
            title={t('cart.emptyTitle')}
            body={t('cart.emptyBody')}
            action={
              <button
                className="btn btn-primary btn-sm"
                type="button"
                onClick={() => replace({ name: "service", id: "shopping" })}
              >
                {t('cart.openShop')}
              </button>
            }
          />
        )}
      </Page>
    )
  }

  return (
    <Page title={t('cart.title')} onBack={pop}>
      <div className="desk-cols cols-side cart-layout">
        <div className="col">
          <p className="note">
            <Icon name="info" size={18} />
            <span> {t('cart.note')}</span>
          </p>

          <ul className="card list">
            {cart.map((entry) => {
              const item = shopItems.find((product) => product.id === entry.id)
              return (
                <li className="row" key={entry.id}>
                  <span className="ic t1">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="row-main">
                    <strong>{pick(item.title, lang)}</strong>
                    <small>{formatEGP(item.price)} · {pick(item.sub, lang)}</small>
                  </span>
                  <span className="stepper">
                    <button
                      type="button"
                      aria-label={t('cart.removeOne', { title: pick(item.title, lang) })}
                      onClick={() => setQty(entry.id, entry.qty - 1)}
                    >
                      <Icon name={entry.qty === 1 ? "trash" : "minus"} size={16} />
                    </button>
                    <b aria-live="polite">{entry.qty}</b>
                    <button
                      type="button"
                      aria-label={t('cart.addOne', { title: pick(item.title, lang) })}
                      onClick={() => setQty(entry.id, entry.qty + 1)}
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="col">
          <div className="card total">
            <div>
              <span>{t(cartCount === 1 ? 'cart.itemOne' : 'cart.itemMany', { count: cartCount })}</span>
              <b>{formatEGP(cartTotal)}</b>
            </div>
            <div>
              <span>{t('cart.delivery')}</span>
              <b>{t('cart.free')}</b>
            </div>
            <button
              className="btn btn-primary btn-lg"
              type="button"
              onClick={() => setShowConfirm(true)}
            >
              {t('cart.checkout', { amount: formatEGP(cartTotal) })}
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <ConfirmSheet
          title={t('cart.confirmTitle')}
          rows={[
            [t('cart.labelItems'), cartCount],
            [t('cart.labelTotal'), formatEGP(cartTotal)],
            [t('cart.labelPayWith'), t('cart.lineBalance')]
          ]}
          cost={cartTotal}
          confirmLabel={t('cart.placeOrder')}
          note={t('cart.confirmNote')}
          onConfirm={() => {
            if (checkout()) {
              setShowConfirm(false)
              setPlaced(true)
            }
          }}
          onClose={() => setShowConfirm(false)}
        />
      )}
    </Page>
  )
}
