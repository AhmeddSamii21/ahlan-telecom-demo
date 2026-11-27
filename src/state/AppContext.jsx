import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useLang, translate } from '../i18n/LanguageContext.jsx'
import { lines } from '../data/lines.js'
import { navTabs } from '../data/navTabs.js'
import { offers } from '../data/offers.js'
import { plans } from '../data/plans.js'
import { notifications } from '../data/notifications.js'
import { shopItems } from '../data/shopItems.js'
import { bills } from '../data/bills.js'
import { entertainment } from '../data/entertainment.js'
import { round2 } from '../utils/money.js'
import { formatEGP, formatPhone } from '../utils/format.js'

const AppContext = createContext(null)

// Bilingual text for state entries (history, notifications) so a language switch
// translates them without touching any app logic.
const bi = (key, vars) => ({
  ar: translate(key, vars, 'ar'),
  en: translate(key, vars, 'en')
})
const biVars = (key, makeVars) => ({
  ar: translate(key, makeVars('ar'), 'ar'),
  en: translate(key, makeVars('en'), 'en')
})

const freshAccounts = () => lines.map((line) => JSON.parse(JSON.stringify(line)))

const freshNotifs = () => JSON.parse(JSON.stringify(notifications))

const freshCart = () => [{ id: "p-cable", qty: 1 }, { id: "p-case", qty: 1 }]

const cartTotals = (items) => {
  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const total = round2(items.reduce((sum, item) => {
    const product = shopItems.find((entry) => entry.id === item.id)
    return sum + (product ? product.price * item.qty : 0)
  }, 0))
  return { count, total }
}

const readTheme = () => {
  try {
    const saved = localStorage.getItem('ahlan-theme')
    return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
  } catch {
    return 'system'
  }
}

export function AppProvider({ children }) {
  const { lang, t, pick } = useLang()
  const [accounts, setAccounts] = useState(freshAccounts)
  const [activeId, setActiveId] = useState('a1')
  const account = accounts.find((item) => item.id === activeId)
  const [hide, setHide] = useState(false)
  const [rechargeOpen, setRechargeOpen] = useState(false)
  const [tab, setTab] = useState(navTabs[0].id)
  const [offerCat, setOfferCat] = useState('All')
  const [views, setViews] = useState([])
  const [toastMsg, setToastMsg] = useState(null)
  const [theme, setTheme] = useState(readTheme)
  const [notifs, setNotifs] = useState(freshNotifs)
  const [cart, setCart] = useState(freshCart)
  const [recent, setRecent] = useState([])
  const { count: cartCount, total: cartTotal } = cartTotals(cart)
  const unread = notifs.filter((item) => !item.read).length
  const txCounter = useRef(0)
  const toastSeq = useRef(0)
  const notifSeq = useRef(0)
  const rewardSeq = useRef(0)
  const toastTimer = useRef(null)
  const stateRef = useRef({ accounts, activeId })
  const cartRef = useRef(cart)

  useEffect(() => {
    stateRef.current = { accounts, activeId }
  }, [accounts, activeId])

  useEffect(() => {
    cartRef.current = cart
  }, [cart])

  useEffect(() => {
    if (theme === 'system') {
      document.documentElement.removeAttribute('data-theme')
    } else {
      document.documentElement.dataset.theme = theme
    }
    try {
      localStorage.setItem('ahlan-theme', theme)
    } catch {
      // Storage unavailable: keep the in-memory theme.
    }
  }, [theme])

  useEffect(() => () => {
    if (toastTimer.current !== null) clearTimeout(toastTimer.current)
  }, [])

  const updateActive = useCallback((fn) => {
    const currentState = stateRef.current
    const current = currentState.accounts.find((item) => item.id === currentState.activeId)
    const next = fn(current)
    const nextAccounts = currentState.accounts.map((item) => (
      item.id === currentState.activeId ? next : item
    ))
    stateRef.current = { ...currentState, accounts: nextAccounts }
    setAccounts(nextAccounts)
    return next
  }, [])

  const toggleHide = useCallback(() => setHide((value) => !value), [])
  const getPlan = useCallback((planId) => plans.find((plan) => plan.id === planId), [])
  const openRecharge = useCallback(() => setRechargeOpen(true), [])
  const closeRecharge = useCallback(() => setRechargeOpen(false), [])
  const goTab = useCallback((id) => {
    setTab(id)
    setViews([])
  }, [])
  const goOffers = useCallback((cat) => {
    setOfferCat(cat)
    goTab('offers')
  }, [goTab])
  const push = useCallback((view) => setViews((current) => [...current, view]), [])
  const pop = useCallback(() => setViews((current) => current.slice(0, -1)), [])
  const replace = useCallback((view) => setViews((current) => (
    current.length ? [...current.slice(0, -1), view] : [view]
  )), [])

  const dismissToast = useCallback(() => {
    if (toastTimer.current !== null) clearTimeout(toastTimer.current)
    toastTimer.current = null
    setToastMsg(null)
  }, [])

  const toast = useCallback((msg, tone = 'ok') => {
    if (toastTimer.current !== null) clearTimeout(toastTimer.current)
    const id = ++toastSeq.current
    setToastMsg({ id, msg, tone })
    toastTimer.current = setTimeout(() => {
      setToastMsg(null)
      toastTimer.current = null
    }, 3400)
  }, [])

  const pushNotif = useCallback((title, body, icon, go) => {
    const id = `n-demo-${++notifSeq.current}`
    setNotifs((current) => [
      { id, title, body, when: bi('common.justNow'), read: false, icon, go },
      ...current
    ])
  }, [])

  const markRead = useCallback((id) => {
    setNotifs((current) => current.map((item) => (
      item.id === id ? { ...item, read: true } : item
    )))
  }, [])

  const markAllRead = useCallback(() => {
    setNotifs((current) => current.map((item) => ({ ...item, read: true })))
  }, [])

  const clearNotifs = useCallback(() => setNotifs([]), [])

  const addRecent = useCallback((q) => {
    const term = q.trim()
    if (!term) return
    const lower = term.toLowerCase()
    setRecent((current) => [
      term,
      ...current.filter((entry) => entry.toLowerCase() !== lower)
    ].slice(0, 5))
  }, [])

  const clearRecent = useCallback(() => setRecent([]), [])

  const redeem = useCallback((reward) => {
    const current = stateRef.current.accounts.find((item) => item.id === stateRef.current.activeId)
    if (current.points < reward.cost) return { ok: false }

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let code = 'AH-'
    for (let i = 0; i < 4; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)]
    }

    const redeemedId = `rw-demo-${++rewardSeq.current}`
    const txId = `tx-demo-${++txCounter.current}`
    const value = reward.value || 0

    updateActive((active) => ({
      ...active,
      points: active.points - reward.cost,
      balance: reward.kind === 'credit' ? round2(active.balance + value) : active.balance,
      extra: reward.kind === 'data'
        ? { ...active.extra, data: active.extra.data + value }
        : active.extra,
      redeemed: [{
        id: redeemedId,
        title: reward.title,
        code,
        when: bi('common.justNow')
      }, ...active.redeemed],
      tx: [{
        id: txId,
        title: reward.title,
        sub: bi('rewards.txSub'),
        amount: reward.kind === 'credit' ? value : 0,
        points: -reward.cost,
        when: bi('common.justNow'),
        kind: 'reward'
      }, ...active.tx]
    }))
    toast(t('toast.redeemed', { title: pick(reward.title, lang), code }))
    return { ok: true, code }
  }, [lang, pick, t, toast, updateActive])

  const spend = useCallback((amount, title, sub, kind) => {
    const current = stateRef.current.accounts.find((item) => item.id === stateRef.current.activeId)
    if (round2(current.balance) < round2(amount)) return false

    updateActive((active) => ({
      ...active,
      balance: round2(active.balance - amount),
      tx: [{
        id: `tx-demo-${++txCounter.current}`,
        title,
        sub,
        amount: -amount,
        when: 'Just now',
        kind
      }, ...active.tx]
    }))
    return true
  }, [updateActive])

  const addToCart = useCallback((id) => {
    const item = shopItems.find((entry) => entry.id === id)
    setCart((current) => {
      const existing = current.find((entry) => entry.id === id)
      return existing
        ? current.map((entry) => (
          entry.id === id ? { ...entry, qty: entry.qty + 1 } : entry
        ))
        : [...current, { id, qty: 1 }]
    })
    toast(t('toast.addedToCart', { title: pick(item.title, lang) }))
  }, [lang, pick, t, toast])

  const setQty = useCallback((id, qty) => {
    setCart((current) => (qty <= 0
      ? current.filter((entry) => entry.id !== id)
      : current.map((entry) => (
        entry.id === id ? { ...entry, qty } : entry
      ))))
  }, [])

  const checkout = useCallback(() => {
    const n = 4800 + Math.floor(Math.random() * 190)
    const { count, total } = cartTotals(cartRef.current)
    const title = bi('shop.txOrder', { n })
    const sub = bi(count === 1 ? 'shop.txItemOne' : 'shop.txItemMany', { count })
    if (!spend(total, title, sub, 'purchase')) return false

    setCart([])
    pushNotif(
      bi('shop.notifTitle'),
      biVars('shop.notifBody', (language) => ({
        n,
        amount: formatEGP(total, language)
      })),
      'bag'
    )
    toast(t('toast.orderPlaced', { n }))
    return true
  }, [pushNotif, spend, t, toast])

  const payBill = useCallback((id) => {
    const bill = bills.find((item) => item.id === id)
    if (!bill) return false
    const title = pick(bill.title, lang)
    if (!spend(bill.amount, bi('payments.txBill', { title }), bill.sub, 'bill')) return false

    updateActive((active) => ({ ...active, paidBills: [...active.paidBills, id] }))
    toast(t('toast.billPaid', { title }))
    return true
  }, [lang, pick, spend, t, toast, updateActive])

  const activateOffer = useCallback((id) => {
    const offer = offers.find((item) => item.id === id)
    if (!offer) return false
    const title = pick(offer.title, lang)
    const validity = pick(offer.validity, lang)
    if (!spend(offer.price, title, t('offers.txSub'), 'offer')) return false

    updateActive((active) => {
      const grant = offer.grant || {}
      return {
        ...active,
        offers: [...active.offers, id],
        extra: {
          ...active.extra,
          data: active.extra.data + (grant.data ?? 0),
          minutes: active.extra.minutes + (grant.minutes ?? 0)
        }
      }
    })
    toast(t('toast.offerActivated', { title }))
    pushNotif(t('offers.activeNotifTitle', { title }), t('offers.activeNotifBody', { validity }), 'tag')
    return true
  }, [lang, pick, pushNotif, spend, t, toast, updateActive])

  const subscribe = useCallback((id) => {
    const item = entertainment.find((entry) => entry.id === id)
    if (!item) return false
    if (!spend(item.price, item.title, bi('ent.txSub'), 'sub')) return false

    updateActive((active) => ({ ...active, subs: [...active.subs, id] }))
    toast(t('toast.subscribed', { title: pick(item.title, lang) }))
    return true
  }, [lang, pick, spend, t, toast, updateActive])

  const cancelSub = useCallback((id) => {
    const item = entertainment.find((entry) => entry.id === id)
    updateActive((active) => ({
      ...active,
      subs: active.subs.filter((entry) => entry !== id)
    }))
    toast(t('toast.subscriptionCancelled', { title: pick(item.title, lang) }), 'info')
  }, [lang, pick, t, toast, updateActive])

  const setAutoRecharge = useCallback((on) => {
    updateActive((active) => ({ ...active, autoRecharge: on }))
    toast(t(on ? 'toast.autoRechargeOn' : 'toast.autoRechargeOff'))
  }, [t, toast, updateActive])

  const changePlan = useCallback((planId) => {
    const plan = plans.find((item) => item.id === planId)
    if (!plan) return false
    updateActive((active) => ({ ...active, planId }))
    toast(t('toast.planChanged', { name: plan.name }))
    if (pushNotif) {
      pushNotif(t('plan.changedNotifTitle'), t('plan.changedNotifBody', { name: plan.name }), 'sliders')
    }
    return true
  }, [pushNotif, t, toast, updateActive])

  const recharge = useCallback((amount) => {
    const current = stateRef.current.accounts.find((item) => item.id === stateRef.current.activeId)
    const newBalance = current.balance + amount
    const newTx = {
      id: `tx-demo-${++txCounter.current}`,
      title: 'Recharge',
      sub: 'Demo top-up',
      amount: amount,
      points: amount,
      when: bi('common.justNow'),
      kind: 'recharge'
    }

    updateActive((active) => ({
      ...active,
      balance: active.balance + amount,
      points: active.points + amount,
      tx: [newTx, ...active.tx]
    }))

    pushNotif(
      bi('recharge.notifTitle'),
      biVars('recharge.notifBody', (language) => ({
        amount: formatEGP(amount, language),
        phone: formatPhone(current.number),
        points: amount
      })),
      'wallet',
      'payments'
    )

    return newBalance
  }, [pushNotif, updateActive])

  const switchAccount = useCallback((id) => {
    if (id === stateRef.current.activeId) return
    const target = stateRef.current.accounts.find((item) => item.id === id)
    stateRef.current = { ...stateRef.current, activeId: id }
    setActiveId(id)
    toast(t('toast.switchedAccount', { label: pick(target.label, lang), number: formatPhone(target.number) }), 'info')
  }, [lang, pick, t, toast])

  const resetDemo = useCallback(() => {
    const fresh = freshAccounts()
    stateRef.current = { accounts: fresh, activeId: 'a1' }
    setAccounts(fresh)
    setActiveId('a1')
    setNotifs(freshNotifs())
    setCart(freshCart())
    setRecent([])
    setHide(false)
    setViews([])
    setOfferCat('All')
    setRechargeOpen(false)
    setTab('home')
    toast(t('toast.demoReset'), 'info')
  }, [t, toast])

  return (
    <AppContext.Provider
      value={{
        account,
        accounts,
        activeId,
        name: 'Ahmed',
        letter: 'A',
        switchAccount,
        hide,
        toggleHide,
        getPlan,
        tab,
        goTab,
        offerCat,
        setOfferCat,
        goOffers,
        views,
        push,
        pop,
        replace,
        notifs,
        unread,
        recent,
        addRecent,
        clearRecent,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        setQty,
        checkout,
        payBill,
        pushNotif,
        markRead,
        markAllRead,
        clearNotifs,
        redeem,
        spend,
        activateOffer,
        subscribe,
        cancelSub,
        setAutoRecharge,
        changePlan,
        recharge,
        theme,
        setTheme,
        resetDemo,
        toastMsg,
        toast,
        dismissToast,
        rechargeOpen,
        openRecharge,
        closeRecharge
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
