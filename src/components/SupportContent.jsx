import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'
import SectionHeader from './SectionHeader.jsx'
import { faq } from '../data/faq.js'
import { useApp } from '../state/AppContext.jsx'
import { formatBalance, formatNumber, formatPhone } from '../utils/format.js'
import { getRemaining } from '../utils/usage.js'

const quickPrompts = ['My balance', 'Data left', 'How do I recharge?']

export default function SupportContent() {
  const { account, getPlan, push, openRecharge } = useApp()
  const [messages, setMessages] = useState(() => [
    {
      id: 1,
      from: 'bot',
      text: "Hi Ahmed, I'm the demo assistant. Ask about your balance, data or recharging."
    }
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
    if (/balance|credit/.test(lower)) {
      return `Your balance on ${formatPhone(account.number)} is EGP ${formatBalance(account.balance)}.`
    }
    if (/data|gb|internet|usage/.test(lower)) {
      const plan = getPlan(account.planId)
      const { totals, left } = getRemaining(account, plan)
      return `You have ${left.data.toFixed(1)} GB of ${totals.data} GB left this cycle.`
    }
    if (/recharge|top ?up/.test(lower)) {
      return "Tap Recharge on the home screen, pick an amount and confirm. It's a simulation, so nothing is charged."
    }
    if (/bill|pay/.test(lower)) {
      return 'Open Utilities from the home bubbles to pay demo bills from your balance.'
    }
    if (/point|reward/.test(lower)) {
      return `You have ${formatNumber(account.points)} points. Open Rewards to redeem them.`
    }
    return "I'm a demo assistant, so I only know about balance, data, recharging, bills and points."
  }

  const send = (value) => {
    const trimmed = value.trim()
    if (!trimmed) return

    setMessages((current) => [...current, { id: ++messageSeq.current, from: 'me', text: trimmed }])
    setText('')
    replyTimer.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: ++messageSeq.current, from: 'bot', text: replyFor(trimmed) }
      ])
      replyTimer.current = null
    }, 600)
  }

  return (
    <div className="stack">
      <div className="desk-cols cols-half">
        <div className="col">
          <section className="card chat" aria-label="Chat with demo assistant">
            <div className="chat-log" role="log" aria-live="polite">
              {messages.map((message) => (
                <p className={'msg ' + message.from} key={message.id}>{message.text}</p>
              ))}
              <div ref={endRef} />
            </div>

            <div className="chips-wrap">
              {quickPrompts.map((prompt) => (
                <button className="fchip" type="button" key={prompt} onClick={() => send(prompt)}>
                  {prompt}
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
                aria-label="Message"
                placeholder="Type a message"
                autoComplete="off"
                onChange={(event) => setText(event.target.value)}
              />
              <button className="ibtn send" type="submit" aria-label="Send message">
                <Icon name="send" size={18} />
              </button>
            </form>
          </section>
        </div>

        <div className="col">
          <SectionHeader title="Common questions" />
          <div className="card list">
            {faq.map((item, index) => {
              const open = openFaq === index
              return (
                <div className="faq" key={item.q}>
                  <button
                    className="row"
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                  >
                    <span className="row-main">
                      <strong>{item.q}</strong>
                    </span>
                    <span className={'chev' + (open ? ' up' : '')}>
                      <Icon name="chev-d" size={18} />
                    </span>
                  </button>
                  {open && <p className="faq-a">{item.a}</p>}
                </div>
              )
            })}
          </div>

          <div className="two">
            <button className="btn btn-soft" type="button" onClick={() => push({ name: "usage" })}>
              Check usage
            </button>
            <button className="btn btn-soft" type="button" onClick={openRecharge}>
              Recharge
            </button>
          </div>

          <p className="fine center">Demo support. There is no real hotline behind this page.</p>
        </div>
      </div>
    </div>
  )
}
