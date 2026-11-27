import { Icon } from './Icon.jsx'
import Sheet from './Sheet.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { round2 } from '../utils/money.js'
import { formatEGP } from '../utils/format.js'

export default function ConfirmSheet({
  title,
  rows,
  cost,
  confirmLabel,
  onConfirm,
  onClose,
  note
}) {
  const { account, openRecharge } = useApp()
  const { t } = useLang()
  const shortBy = round2(cost - account.balance)
  const notEnough = cost > 0 && shortBy > 0

  return (
    <Sheet title={title} onClose={onClose}>
      <dl className="summary">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        {cost > 0 && (
          <div>
            <dt>{t('confirm.balanceAfter')}</dt>
            <dd>
              {notEnough
                ? t('confirm.notEnough')
                : formatEGP(account.balance - cost)}
            </dd>
          </div>
        )}
      </dl>

      {notEnough && (
        <p className="warn-note" role="alert">
          <Icon name="info" size={18} />
          <span>{t('confirm.shortBy', { amount: formatEGP(shortBy) })}</span>
        </p>
      )}

      {note && <p className="fine">{note}</p>}

      <div className="sheet-actions">
        <button className="btn btn-soft" type="button" onClick={onClose}>
          {t('common.cancel')}
        </button>
        {notEnough ? (
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => {
              onClose()
              openRecharge()
            }}
          >
            <Icon name="plus" size={18} />
            {t('common.recharge')}
          </button>
        ) : (
          <button className="btn btn-primary" type="button" autoFocus onClick={onConfirm}>
            {confirmLabel}
          </button>
        )}
      </div>
    </Sheet>
  )
}
