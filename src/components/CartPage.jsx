import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { shopItems } from '../data/shopItems.js'
import { useApp } from '../state/AppContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function CartPage() {
  const { cart, cartCount, cartTotal, pop, replace, setQty, checkout } = useApp()
  const [showConfirm, setShowConfirm] = useState(false)
  const [placed, setPlaced] = useState(false)

  if (cart.length === 0) {
    return (
      <Page title="Cart" onBack={pop}>
        {placed ? (
          <Empty
            icon="check"
            title="Order placed"
            body="Your demo order is on its way. Track it from Payments history."
            action={
              <button className="btn btn-soft btn-sm" type="button" onClick={pop}>
                Back to home
              </button>
            }
          />
        ) : (
          <Empty
            icon="cart"
            title="Your cart is empty"
            body="Browse accessories and devices to add some items."
            action={
              <button
                className="btn btn-primary btn-sm"
                type="button"
                onClick={() => replace({ name: "service", id: "shopping" })}
              >
                Open shop
              </button>
            }
          />
        )}
      </Page>
    )
  }

  return (
    <Page title="Cart" onBack={pop}>
      <div className="desk-cols cols-side cart-layout">
        <div className="col">
          <p className="note">
            <Icon name="info" size={18} />
            <span> Demo items. Checkout pays from your line balance.</span>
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
                    <strong>{item.title}</strong>
                    <small>{formatEGP(item.price)} · {item.sub}</small>
                  </span>
                  <span className="stepper">
                    <button
                      type="button"
                      aria-label={"Remove one " + item.title}
                      onClick={() => setQty(entry.id, entry.qty - 1)}
                    >
                      <Icon name={entry.qty === 1 ? "trash" : "minus"} size={16} />
                    </button>
                    <b aria-live="polite">{entry.qty}</b>
                    <button
                      type="button"
                      aria-label={"Add one " + item.title}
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
              <span>{cartCount} item{cartCount === 1 ? "" : "s"}</span>
              <b>{formatEGP(cartTotal)}</b>
            </div>
            <div>
              <span>Delivery</span>
              <b>Free (demo)</b>
            </div>
            <button
              className="btn btn-primary btn-lg"
              type="button"
              onClick={() => setShowConfirm(true)}
            >
              Checkout, {formatEGP(cartTotal)}
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <ConfirmSheet
          title="Confirm order"
          rows={[
            ["Items", cartCount],
            ["Total", formatEGP(cartTotal)],
            ["Pay with", "Line balance (demo)"]
          ]}
          cost={cartTotal}
          confirmLabel="Place order"
          note="Simulation only. No real payment is made."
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
