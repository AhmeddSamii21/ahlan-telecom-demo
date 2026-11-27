import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'
import Empty from './Empty.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang, translate } from '../i18n/LanguageContext.jsx'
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

const suggestionKeys = ['data', 'bill', 'earbuds', 'roaming', 'points', 'music']

export default function SearchPage() {
  const { pop, push, goTab, recent, addRecent, clearRecent } = useApp()
  const { lang, t, pick } = useLang()
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  // Search in the active language and still find entries by their other-language text.
  const both = (field) => {
    if (field && typeof field === 'object') return `${field.ar || ''} ${field.en || ''}`
    return field || ''
  }
  const keyText = (key) => `${translate(key, undefined, 'ar')} ${translate(key, undefined, 'en')}`

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const index = useMemo(() => [
    ...serviceCategories.map((item) => ({
      id: item.id,
      title: t(`service.${item.id}`, {}, pick(item.label, lang)),
      sub: pick(item.blurb, lang),
      type: t('search.type.service'),
      icon: item.icon,
      keys: `service ${keyText(`service.${item.id}`)} ${both(item.label)} ${both(item.blurb)}`,
      go: () => push({ name: 'service', id: item.id })
    })),
    ...offers.map((item) => ({
      id: item.id,
      title: pick(item.title, lang),
      sub: `${pick(item.short, lang)}, ${formatEGP(item.price)}`,
      type: t('search.type.offer'),
      icon: offerIcons[pick(item.cat, 'en')] || 'tag',
      keys: `${both(item.title)} ${both(item.short)} ${both(item.cat)} ${formatEGP(item.price)} ${keyText('search.type.offer')} offer bundle pack`,
      go: () => push({ name: 'offer', id: item.id })
    })),
    ...shopItems.map((item) => ({
      id: item.id,
      title: pick(item.title, lang),
      sub: `${pick(item.sub, lang)}, ${formatEGP(item.price)}`,
      type: t('search.type.shop'),
      icon: item.icon,
      keys: `${both(item.title)} ${both(item.sub)} ${formatEGP(item.price)} ${keyText('search.type.shop')} shop buy product accessory`,
      go: () => push({ name: 'service', id: 'shopping' })
    })),
    ...bills.map((item) => ({
      id: item.id,
      title: t('search.billResult', { title: pick(item.title, lang) }),
      sub: `${formatEGP(item.amount)}, ${pick(item.due, lang)}`,
      type: t('search.type.bill'),
      icon: item.icon,
      keys: `${both(item.title)} ${keyText('search.billResult')} ${both(item.due)} ${formatEGP(item.amount)} utility pay bill`,
      go: () => push({ name: 'service', id: 'utilities' })
    })),
    ...entertainment.map((item) => ({
      id: item.id,
      title: pick(item.title, lang),
      sub: pick(item.sub, lang),
      type: t('search.type.entertainment'),
      icon: item.icon,
      keys: `${both(item.title)} ${both(item.sub)} subscription stream music game`,
      go: () => push({ name: 'service', id: 'entertainment' })
    })),
    {
      id: 'page-usage',
      title: t('usage.title'),
      sub: t('services.usageSub'),
      type: t('search.type.page'),
      icon: 'chart',
      keys: `${keyText('usage.title')} ${keyText('services.usageSub')} data minutes sms بيانات دقائق رسائل remaining allowance`,
      go: () => push({ name: 'usage' })
    },
    {
      id: 'page-plan',
      title: t('plan.title'),
      sub: t('services.planSub'),
      type: t('search.type.page'),
      icon: 'sliders',
      keys: `${keyText('plan.title')} ${keyText('services.planSub')} subscription upgrade tariff اشتراك باقة`,
      go: () => push({ name: 'plan' })
    },
    {
      id: 'page-rewards',
      title: t('rewards.title'),
      sub: t('services.rewardsSub'),
      type: t('search.type.page'),
      icon: 'gift',
      keys: `${keyText('rewards.title')} ${keyText('services.rewardsSub')} points loyalty redeem voucher نقاط مكافآت استبدال`,
      go: () => push({ name: 'rewards' })
    },
    {
      id: 'page-notifications',
      title: t('notifs.title'),
      sub: t('services.notifsSub'),
      type: t('search.type.page'),
      icon: 'bell',
      keys: `${keyText('notifs.title')} ${keyText('services.notifsSub')} alerts messages تنبيهات إشعارات`,
      go: () => push({ name: 'notifications' })
    },
    {
      id: 'page-cart',
      title: t('cart.title'),
      sub: t('shop.openCart'),
      type: t('search.type.page'),
      icon: 'cart',
      keys: `${keyText('cart.title')} ${keyText('shop.openCart')} basket checkout order سلة طلب`,
      go: () => push({ name: 'cart' })
    },
    {
      id: 'page-payments',
      title: t('payments.history'),
      sub: t('payments.title'),
      type: t('search.type.page'),
      icon: 'receipt',
      keys: `${keyText('payments.history')} ${keyText('payments.title')} transactions payments history receipts مدفوعات سجل عمليات`,
      go: () => goTab('payments')
    }
  ], [goTab, lang, pick, push, t])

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
    <section className="page page-view" aria-label={t('search.title')}>
      <div className="topbar gut">
        <button className="ibtn" type="button" aria-label={t('search.closeAria')} onClick={pop}>
          <Icon name="chev-l" />
        </button>
        <div className="searchbox-wrap">
          <div className="searchbox">
            <Icon name="search" size={18} />
            <input
              ref={inputRef}
              type="search"
              value={text}
              aria-label={t('search.title')}
              placeholder={t('search.placeholder')}
              autoComplete="off"
              autoFocus
              onChange={(event) => setText(event.target.value)}
            />
            {text !== '' && (
              <button className="clear" type="button" aria-label={t('search.clearAria')} onClick={clear}>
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
                    <h3>{t('search.recent')}</h3>
                    <button className="link" type="button" onClick={clearRecent}>
                      {t('search.clear')}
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
                <h3>{t('search.try')}</h3>
              </div>
              <div className="chips-wrap">
                {suggestionKeys.map((key) => (
                  <button
                    className="fchip"
                    type="button"
                    key={key}
                    onClick={() => setText(t(`search.suggestion.${key}`))}
                  >
                    {t(`search.suggestion.${key}`)}
                  </button>
                ))}
              </div>
            </>
          )}

          {query && results.length === 0 && (
            <Empty
              icon="search"
              title={t('search.noResults', { query })}
              body={t('search.noResultsBody')}
              action={
                <button className="btn btn-soft btn-sm" type="button" onClick={clear}>
                  {t('search.clearSearch')}
                </button>
              }
            />
          )}

          {query && results.length > 0 && (
            <>
              <p className="fine" aria-live="polite">
                {t(results.length === 1 ? 'search.resultOne' : 'search.resultMany', { n: results.length })}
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
