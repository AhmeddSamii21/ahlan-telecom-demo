import { Icon } from './Icon.jsx'
import { useApp } from '../state/AppContext.jsx'

export default function Toast() {
  const { toastMsg } = useApp()

  return (
    <div className="toast-zone" aria-live="polite" role="status">
      {toastMsg && (
        <div className={'toast ' + toastMsg.tone} key={toastMsg.id}>
          <Icon name={toastMsg.tone === 'warn' ? 'info' : 'check'} size={18} />
          <span>{toastMsg.msg}</span>
        </div>
      )}
    </div>
  )
}
