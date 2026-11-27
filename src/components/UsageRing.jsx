import { useLang } from '../i18n/LanguageContext.jsx'
import { formatNumber } from '../utils/format.js'

export default function UsageRing({ pct, label, value, tint }) {
  const { t } = useLang()
  const u = Math.min(1, Math.max(0, pct))
  const circumference = 2 * Math.PI * 24
  const rounded = Math.round(u * 100)

  return (
    <div className="ring-item">
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        role="img"
        aria-label={t('home.remaining', { label, n: rounded })}
      >
        <circle
          cx="32"
          cy="32"
          r="24"
          fill="none"
          stroke="var(--ring-track)"
          strokeWidth="7"
        />
        <circle
          cx="32"
          cy="32"
          r="24"
          fill="none"
          stroke={tint}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${circumference * u} ${circumference}`}
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="36" textAnchor="middle" className="ring-pct">
          {formatNumber(rounded)}%
        </text>
      </svg>
      <b>{label}</b>
      <small>{value}</small>
    </div>
  )
}
