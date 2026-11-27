import { Icon } from './Icon.jsx'
import { shopItems } from '../data/shopItems.js'
import { useApp } from '../state/AppContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function ShoppingContent() {
  const { cart, addToCart, push } = useApp()

  return (
    <div className="stack">
      <p className="note">
        <Icon name="info" size={18} />
        <span> Demo catalogue. Items are added to your cart and paid from your line balance.</span>
      </p>

      <div className="prod-grid">
        {shopItems.map((item) => {
          const qty = cart.find((entry) => entry.id === item.id)?.qty ?? 0
          return (
            <article className="prod" key={item.id}>
              <i className="prod-ic">
                <Icon name={item.icon} size={30} />
              </i>
              <strong>{item.title}</strong>
              <small>{item.sub}</small>
              <div className="prod-foot">
                <b>{formatEGP(item.price)}</b>
                <button
                  className="btn btn-primary btn-xs"
                  type="button"
                  aria-label={"Add " + item.title + " to cart"}
                  onClick={() => addToCart(item.id)}
                >
                  <Icon name="plus" size={15} />
                  {qty > 0 ? qty : 'Add'}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <button className="btn btn-soft" type="button" onClick={() => push({ name: "cart" })}>
        <Icon name="cart" size={18} />
        Open cart
      </button>
    </div>
  )
}
