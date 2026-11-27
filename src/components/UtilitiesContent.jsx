import { useState } from 'react'
import { Icon } from './Icon.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { bills } from '../data/bills.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function UtilitiesContent() {
  const { account, payBill } = useApp()
  const { lang, t, pick } = useLang()
  const [chosenId, setChosenId] = useState(null)
  const chosen = bills.find((item) => item.id === chosenId)

  return (
    <div className="stack">
      <p className="note">
        <Icon name="info" size={18} />
        <span> {t('utilities.note')}</span>
      </p>

      <ul className="card list">
        {bills.map((bill) => {
          const paid = account.paidBills.includes(bill.id)
          return (
            <li className="row" key={bill.id}>
              <span className="ic t4">
                <Icon name={bill.icon} size={20} />
              </span>
              <span className="row-main">
                <strong>{pick(bill.title, lang)}</strong>
                <small>{pick(bill.sub, lang)} · {paid ? t('utilities.paid') : pick(bill.due, lang)}</small>
              </span>
              {paid ? (
                <span className="active-tag static">{t('utilities.paid')}</span>
              ) : (
                <button
                  className="btn btn-primary btn-sm"
                  type="button"
                  aria-label={t('utilities.payAria', {
                    title: pick(bill.title, lang),
                    amount: formatEGP(bill.amount)
                  })}
                  onClick={() => setChosenId(bill.id)}
                >
                  {formatEGP(bill.amount)}
                </button>
              )}
            </li>
          )
        })}
      </ul>

      {chosen && (
        <ConfirmSheet
          title={t('utilities.payTitle', { title: pick(chosen.title, lang) })}
          rows={[
            [t('utilities.labelAccount'), pick(chosen.sub, lang)],
            [t('utilities.labelAmount'), formatEGP(chosen.amount)],
            [t('utilities.labelPayWith'), t('utilities.lineBalance')]
          ]}
          cost={chosen.amount}
          confirmLabel={t('utilities.pay', { amount: formatEGP(chosen.amount) })}
          onConfirm={() => {
            if (payBill(chosen.id)) setChosenId(null)
          }}
          onClose={() => setChosenId(null)}
        />
      )}
    </div>
  )
}
