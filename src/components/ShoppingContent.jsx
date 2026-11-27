import { Icon } from './Icon.jsx'
import { shopItems } from '../data/shopItems.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function ShoppingContent() {
  const { cart, addToCart, push } = useApp()
  const { lang, t, pick } = useLang()

  return (
    <div className="stack">
      <p className="note">
        <Icon name="info" size={18} />
        <span> {t('shop.note')}</span>
      </p>

      <div className="prod-grid">
        {shopItems.map((item) => {
          const qty = cart.find((entry) => entry.id === item.id)?.qty ?? 0
          return (
            <article className="prod" key={item.id}>
              <i className="prod-ic">
                <Icon name={item.icon} size={30} />
              </i>
              <strong>{pick(item.title, lang)}</strong>
              <small>{pick(item.sub, lang)}</small>
              <div className="prod-foot">
                <b>{formatEGP(item.price)}</b>
                <button
                  className="btn btn-primary btn-xs"
                  type="button"
                  aria-label={t('shop.addAria', { title: pick(item.title, lang) })}
                  onClick={() => addToCart(item.id)}
                >
                  <Icon name="plus" size={15} />
                  {qty > 0 ? qty : t('shop.add')}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <button className="btn btn-soft" type="button" onClick={() => push({ name: "cart" })}>
        <Icon name="cart" size={18} />
        {t('shop.openCart')}
      </button>
    </div>
  )
}
