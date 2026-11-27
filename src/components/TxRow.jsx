import { Icon } from './Icon.jsx'
import { txKinds } from '../data/txKinds.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP, formatNumber } from '../utils/format.js'

export default function TxRow({ tx }) {
  const { t, lang, pick } = useLang()
  const [icon, tint] = txKinds[tx.kind] || ['info', 1]
  const title = pick(tx.title, lang)
  const sub = pick(tx.sub, lang)
  const when = pick(tx.when, lang)

  return (
    <li className="row">
      <span className={'ic t' + tint}>
        <Icon name={icon} size={20} />
      </span>
      <span className="row-main">
        <strong>{t(`tx.title.${title}`, {}, title)}</strong>
        <small>
          {t(`tx.sub.${sub}`, {}, sub)} · {t(`tx.when.${when}`, {}, when)}
        </small>
      </span>
      <span className="row-right amt">
        {tx.amount === 0 && tx.points ? (
          <b className="pts">{formatNumber(tx.points)} {t('common.pts')}</b>
        ) : (
          <b className={tx.amount > 0 ? 'pos' : ''}>
            {tx.amount > 0 ? '+' : '-'}{formatEGP(Math.abs(tx.amount))}
          </b>
        )}
        {tx.amount !== 0 && tx.points ? (
          <small className="pts">{t('common.ptsPlus', { n: tx.points })}</small>
        ) : null}
      </span>
    </li>
  )
}
