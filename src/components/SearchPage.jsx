import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'
import Empty from './Empty.jsx'
import { useApp } from '../state/AppContext.jsx'
import { serviceCategories } from '../data/serviceCategories.js'
import { offers } from '../data/offers.js'
import { shopItems } from '../data/shopItems.js'
import { bills } from '../data/bills.js'
import { entertainment } from '../data/entertainment.js'
import { formatEGP } from '../utils/format.js'

const offerIcons = {
  Data: 'data',
  Voice: 'phone',
  Entertainment: 'play',
  Roaming: 'globe'
}

const suggestions = ['data', 'bill', 'earbuds', 'roaming', 'points', 'music']

export default function SearchPage() {
  const { pop, push, goTab, recent, addRecent, clearRecent } = useApp()
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const index = useMemo(() => [
    ...serviceCategories.map((item) => ({
      id: item.id,
      title: item.label,
      sub: item.blurb,
      type: 'Service',
      icon: item.icon,
      keys: 'service',
      go: () => push({ name: 'service', id: item.id })
    })),
    ...offers.map((item) => ({
      id: item.id,
      title: item.title,
      sub: `${item.short}, ${formatEGP(item.price)}`,
      type: 'Offer',
      icon: offerIcons[item.cat] || 'tag',
      keys: `${item.cat} offer bundle pack`,
      go: () => push({ name: 'offer', id: item.id })
    })),
    ...shopItems.map((item) => ({
      id: item.id,
      title: item.title,
      sub: `${item.sub}, ${formatEGP(item.price)}`,
      type: 'Shop',
      icon: item.icon,
      keys: 'shop buy product accessory',
      go: () => push({ name: 'service', id: 'shopping' })
    })),
    ...bills.map((item) => ({
      id: item.id,
      title: `${item.title} bill`,
      sub: `${formatEGP(item.amount)}, ${item.due}`,
      type: 'Bill',
      icon: item.icon,
      keys: 'utility pay bill',
      go: () => push({ name: 'service', id: 'utilities' })
    })),
    ...entertainment.map((item) => ({
      id: item.id,
      title: item.title,
      sub: item.sub,
      type: 'Entertainment',
      icon: item.icon,
      keys: 'subscription stream music game',
      go: () => push({ name: 'service', id: 'entertainment' })
    })),
    {
      id: 'page-usage',
      title: 'Usage',
      sub: 'Data, minutes and SMS',
      type: 'Page',
      icon: 'chart',
      keys: 'data minutes sms remaining allowance',
      go: () => push({ name: 'usage' })
    },
    {
      id: 'page-plan',
      title: 'Manage plan',
      sub: 'Switch or review your plan',
      type: 'Page',
      icon: 'sliders',
      keys: 'subscription upgrade tariff',
      go: () => push({ name: 'plan' })
    },
    {
      id: 'page-rewards',
      title: 'Rewards',
      sub: 'Points and vouchers',
      type: 'Page',
      icon: 'gift',
      keys: 'points loyalty redeem voucher',
      go: () => push({ name: 'rewards' })
    },
    {
      id: 'page-notifications',
      title: 'Notifications',
      sub: 'Alerts and reminders',
      type: 'Page',
      icon: 'bell',
      keys: 'alerts messages',
      go: () => push({ name: 'notifications' })
    },
    {
      id: 'page-cart',
      title: 'Cart',
      sub: 'Items you added',
      type: 'Page',
      icon: 'cart',
      keys: 'basket checkout order',
      go: () => push({ name: 'cart' })
    },
    {
      id: 'page-payments',
      title: 'Payment history',
      sub: 'Recent transactions',
      type: 'Page',
      icon: 'receipt',
      keys: 'transactions payments history receipts',
      go: () => goTab('payments')
    }
  ], [goTab, push])

  const query = text.trim().toLowerCase()
  const words = query.split(/\s+/).filter(Boolean)
  const results = query
    ? index.filter((entry) => {
      const haystack = `${entry.title} ${entry.sub} ${entry.type} ${entry.keys}`.toLowerCase()
      return words.every((word) => haystack.includes(word))
    })
    : []

  const clear = () => {
    setText('')
    inputRef.current?.focus()
  }

  return (
    <section className="page page-view" aria-label="Search">
      <div className="topbar gut">
        <button className="ibtn" type="button" aria-label="Close search" onClick={pop}>
          <Icon name="chev-l" />
        </button>
        <div className="searchbox-wrap">
          <div className="searchbox">
            <Icon name="search" size={18} />
            <input
              ref={inputRef}
              type="search"
              value={text}
              aria-label="Search"
              placeholder="Search services, offers, bills"
              autoComplete="off"
              autoFocus
              onChange={(event) => setText(event.target.value)}
            />
            {text !== '' && (
              <button className="clear" type="button" aria-label="Clear search" onClick={clear}>
                <Icon name="close" size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="page-scroll">
        <div className="page-body gut">
          {!query && (
            <>
              {recent.length > 0 && (
                <>
                  <div className="sub-h">
                    <h3>Recent</h3>
                    <button className="link" type="button" onClick={clearRecent}>
                      Clear
                    </button>
                  </div>
                  <div className="chips-wrap">
                    {recent.map((term) => (
                      <button className="fchip" type="button" key={term} onClick={() => setText(term)}>
                        <Icon name="clock" size={14} />
                        {term}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className="sub-h">
                <h3>Try searching</h3>
              </div>
              <div className="chips-wrap">
                {suggestions.map((term) => (
                  <button className="fchip" type="button" key={term} onClick={() => setText(term)}>
                    {term}
                  </button>
                ))}
              </div>
            </>
          )}

          {query && results.length === 0 && (
            <Empty
              icon="search"
              title={`No results for "${query}"`}
              body="Check the spelling or try a shorter word like data, bill or offer."
              action={
                <button className="btn btn-soft btn-sm" type="button" onClick={clear}>
                  Clear search
                </button>
              }
            />
          )}

          {query && results.length > 0 && (
            <>
              <p className="fine" aria-live="polite">
                {results.length} result{results.length === 1 ? '' : 's'}
              </p>
              <ul className="card list">
                {results.map((entry) => (
                  <li key={entry.id}>
                    <button
                      className="row"
                      type="button"
                      onClick={() => {
                        addRecent(text)
                        entry.go()
                      }}
                    >
                      <span className="ic t1">
                        <Icon name={entry.icon} size={20} />
                      </span>
                      <span className="row-main">
                        <strong>{entry.title}</strong>
                        <small>{entry.sub}</small>
                      </span>
                      <span className="type-tag">{entry.type}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
