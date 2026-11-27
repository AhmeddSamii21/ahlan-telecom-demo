import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Sheet from './Sheet.jsx'
import { rechargeAmounts } from '../data/rechargeAmounts.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP, formatPhone } from '../utils/format.js'

export default function RechargeSheet() {
  const { account, closeRecharge, recharge } = useApp()
  const { t } = useLang()
  const [step, setStep] = useState('pick')
  const [amount, setAmount] = useState(50)
  const [newBalance, setNewBalance] = useState(account.balance)

  const confirm = () => {
    setNewBalance(recharge(amount))
    setStep('done')
  }

  return (
    <Sheet title={t('recharge.title')} onClose={closeRecharge}>
      {step === 'pick' && (
        <>
          <p>{t('recharge.choose', { phone: <b>{formatPhone(account.number)}</b> })}</p>
          <div className="amounts" role="radiogroup" aria-label={t('recharge.amountLabel')}>
            {rechargeAmounts.map((value, index) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={value === amount}
                className={'amt-chip' + (value === amount ? ' on' : '') + (index >= 3 ? ' wide' : '')}
                onClick={() => setAmount(value)}
              >
                <small>{t('common.currency')}</small>
                <b>{value}</b>
              </button>
            ))}
          </div>
          <p className="preview">
            {t('recharge.balanceAfter', { amount: <b>{formatEGP(account.balance + amount)}</b> })}
          </p>
          <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep('confirm')}>
            {t('recharge.continue')}
          </button>
          <p className="fine center">{t('recharge.demoOnly')}</p>
        </>
      )}

      {step === 'confirm' && (
        <>
          <dl className="summary">
            <div>
              <dt>{t('recharge.line')}</dt>
              <dd>{formatPhone(account.number)}</dd>
            </div>
            <div>
              <dt>{t('recharge.amount')}</dt>
              <dd>{formatEGP(amount)}</dd>
            </div>
            <div>
              <dt>{t('recharge.pointsEarned')}</dt>
              <dd>{t('common.ptsPlus', { n: amount })}</dd>
            </div>
            <div>
              <dt>{t('recharge.newBalance')}</dt>
              <dd>{formatEGP(account.balance + amount)}</dd>
            </div>
          </dl>
          <p className="fine">{t('recharge.note')}</p>
          <div className="sheet-actions">
            <button className="btn btn-soft" type="button" onClick={() => setStep('pick')}>
              {t('recharge.back')}
            </button>
            <button className="btn btn-primary" type="button" autoFocus onClick={confirm}>
              {t('recharge.confirm')}
            </button>
          </div>
        </>
      )}

      {step === 'done' && (
        <div className="done">
          <span className="done-ic">
            <Icon name="check" size={34} stroke={2.4} />
          </span>
          <h3>{t('recharge.added', { amount: formatEGP(amount) })}</h3>
          <p data-testid="new-balance-wrap">
            {t('recharge.newBalance')} <b data-testid="new-balance">{formatEGP(newBalance)}</b>
          </p>
          <small>{t('recharge.loyaltyPoints', { n: amount })}</small>
          <button className="btn btn-primary btn-lg" type="button" onClick={closeRecharge}>
            {t('recharge.done')}
          </button>
        </div>
      )}
    </Sheet>
  )
}
