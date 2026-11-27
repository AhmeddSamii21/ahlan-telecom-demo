import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'
import SectionHeader from './SectionHeader.jsx'
import { faq } from '../data/faq.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP, formatNumber, formatPhone } from '../utils/format.js'
import { getRemaining } from '../utils/usage.js'

const quickPromptKeys = ['balance', 'data', 'recharge']

export default function SupportContent() {
  const { account, getPlan, push, openRecharge } = useApp()
  const { lang, t } = useLang()
  const [messages, setMessages] = useState(() => [
    { id: 1, from: 'bot', key: 'support.botHello' }
  ])
  const [text, setText] = useState('')
  const [openFaq, setOpenFaq] = useState(null)
  const messageSeq = useRef(1)
  const replyTimer = useRef(null)
  const endRef = useRef(null)

  useEffect(() => () => {
    if (replyTimer.current !== null) clearTimeout(replyTimer.current)
  }, [])

  useEffect(() => {
    if (endRef.current && typeof endRef.current.scrollIntoView === 'function') {
      endRef.current.scrollIntoView({ block: 'nearest' })
    }
  }, [messages])

  const replyFor = (question) => {
    const lower = question.toLowerCase()
    if (/balance|credit|رصيد/.test(lower)) {
      return {
        key: 'support.replyBalance',
        vars: { phone: formatPhone(account.number), amount: formatEGP(account.balance) }
      }
    }
    if (/data|gb|internet|usage|بيانات|جيجا|استهلاك/.test(lower)) {
      const plan = getPlan(account.planId)
      const { totals, left } = getRemaining(account, plan)
      return {
        key: 'support.replyData',
        vars: { left: left.data.toFixed(1), total: totals.data }
      }
    }
    if (/recharge|top ?up|شحن/.test(lower)) {
      return { key: 'support.replyRecharge' }
    }
    if (/bill|pay|فاتورة|دفع/.test(lower)) {
      return { key: 'support.replyBill' }
    }
    if (/point|reward|نقاط|مكافآت/.test(lower)) {
      return { key: 'support.replyPoints', vars: { n: formatNumber(account.points) } }
    }
    return { key: 'support.replyUnknown' }
  }

  const send = (value) => {
    const trimmed = value.trim()
    if (!trimmed) return

    setMessages((current) => [...current, { id: ++messageSeq.current, from: 'me', text: trimmed }])
    setText('')
    replyTimer.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: ++messageSeq.current, from: 'bot', ...replyFor(trimmed) }
      ])
      replyTimer.current = null
    }, 600)
  }

  return (
    <div className="stack">
      <div className="desk-cols cols-half">
        <div className="col">
          <section className="card chat" aria-label={t('support.chatAria')}>
            <div className="chat-log" role="log" aria-live="polite">
              {messages.map((message) => (
                <p className={'msg ' + message.from} key={message.id}>
                  {message.text ?? t(message.key, message.vars)}
                </p>
              ))}
              <div ref={endRef} />
            </div>

            <div className="chips-wrap">
              {quickPromptKeys.map((key) => (
                <button
                  className="fchip"
                  type="button"
                  key={key}
                  onClick={() => send(t(`support.prompt.${key}`))}
                >
                  {t(`support.prompt.${key}`)}
                </button>
              ))}
            </div>

            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault()
                send(text)
              }}
            >
              <input
                value={text}
                aria-label={t('support.messageAria')}
                placeholder={t('support.placeholder')}
                autoComplete="off"
                onChange={(event) => setText(event.target.value)}
              />
              <button className="ibtn send" type="submit" aria-label={t('support.sendAria')}>
                <Icon name="send" size={18} />
              </button>
            </form>
          </section>
        </div>

        <div className="col">
          <SectionHeader title={t('support.faqTitle')} />
          <div className="card list">
            {faq.map((item, index) => {
              const open = openFaq === index
              return (
                <div className="faq" key={index}>
                  <button
                    className="row"
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                  >
                    <span className="row-main">
                      <strong>{pick(item.q, lang)}</strong>
                    </span>
                    <span className={'chev' + (open ? ' up' : '')}>
                      <Icon name="chev-d" size={18} />
                    </span>
                  </button>
                  {open && <p className="faq-a">{pick(item.a, lang)}</p>}
                </div>
              )
            })}
          </div>

          <div className="two">
            <button className="btn btn-soft" type="button" onClick={() => push({ name: "usage" })}>
              {t('support.checkUsage')}
            </button>
            <button className="btn btn-soft" type="button" onClick={openRecharge}>
              {t('support.recharge')}
            </button>
          </div>

          <p className="fine center">{t('support.footer')}</p>
        </div>
      </div>
    </div>
  )
}
