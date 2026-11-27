import { Icon } from './Icon.jsx'
import { txKinds } from '../data/txKinds.js'
import { formatEGP, formatNumber } from '../utils/format.js'

export default function TxRow({ tx }) {
  const [icon, tint] = txKinds[tx.kind] || ['info', 1]

  return (
    <li className="row">
      <span className={'ic t' + tint}>
        <Icon name={icon} size={20} />
      </span>
      <span className="row-main">
        <strong>{tx.title}</strong>
        <small>{tx.sub} · {tx.when}</small>
      </span>
      <span className="row-right amt">
        {tx.amount === 0 && tx.points ? (
          <b className="pts">{formatNumber(tx.points)} pts</b>
        ) : (
          <b className={tx.amount > 0 ? 'pos' : ''}>
            {tx.amount > 0 ? '+' : '-'}{formatEGP(Math.abs(tx.amount))}
          </b>
        )}
        {tx.amount !== 0 && tx.points ? (
          <small className="pts">+{tx.points} pts</small>
        ) : null}
      </span>
    </li>
  )
}
