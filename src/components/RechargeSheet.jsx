import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Sheet from './Sheet.jsx'
import { rechargeAmounts } from '../data/rechargeAmounts.js'
import { useApp } from '../state/AppContext.jsx'
import { formatBalance, formatEGP, formatPhone } from '../utils/format.js'

export default function RechargeSheet() {
  const { account, closeRecharge, recharge } = useApp()
  const [step, setStep] = useState('pick')
  const [amount, setAmount] = useState(50)
  const [newBalance, setNewBalance] = useState(account.balance)

  const confirm = () => {
    setNewBalance(recharge(amount))
    setStep('done')
  }

  return (
    <Sheet title="Recharge" onClose={closeRecharge}>
      {step === 'pick' && (
        <>
          <p>Choose an amount for <b>{formatPhone(account.number)}</b></p>
          <div className="amounts" role="radiogroup" aria-label="Recharge amount">
            {rechargeAmounts.map((value, index) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={value === amount}
                className={'amt-chip' + (value === amount ? ' on' : '') + (index >= 3 ? ' wide' : '')}
                onClick={() => setAmount(value)}
              >
                <small>EGP</small>
                <b>{value}</b>
              </button>
            ))}
          </div>
          <p className="preview">
            Balance after: <b>EGP {formatBalance(account.balance + amount)}</b>
          </p>
          <button className="btn btn-primary btn-lg" type="button" onClick={() => setStep('confirm')}>
            Continue
          </button>
          <p className="fine center">Demo only. No payment details are requested.</p>
        </>
      )}

      {step === 'confirm' && (
        <>
          <dl className="summary">
            <div>
              <dt>Line</dt>
              <dd>{formatPhone(account.number)}</dd>
            </div>
            <div>
              <dt>Amount</dt>
              <dd>{formatEGP(amount)}</dd>
            </div>
            <div>
              <dt>Points earned</dt>
              <dd>+{amount} pts</dd>
            </div>
            <div>
              <dt>New balance</dt>
              <dd>EGP {formatBalance(account.balance + amount)}</dd>
            </div>
          </dl>
          <p className="fine">
            Your balance only changes after you confirm. This is a simulation and does not reach a
            real telecom account.
          </p>
          <div className="sheet-actions">
            <button className="btn btn-soft" type="button" onClick={() => setStep('pick')}>
              Back
            </button>
            <button className="btn btn-primary" type="button" autoFocus onClick={confirm}>
              Confirm recharge
            </button>
          </div>
        </>
      )}

      {step === 'done' && (
        <div className="done">
          <span className="done-ic">
            <Icon name="check" size={34} stroke={2.4} />
          </span>
          <h3>{formatEGP(amount)} added</h3>
          <p>
            New balance <b data-testid="new-balance">EGP {formatBalance(newBalance)}</b>
          </p>
          <small>+{amount} loyalty points (demo)</small>
          <button className="btn btn-primary btn-lg" type="button" onClick={closeRecharge}>
            Done
          </button>
        </div>
      )}
    </Sheet>
  )
}
