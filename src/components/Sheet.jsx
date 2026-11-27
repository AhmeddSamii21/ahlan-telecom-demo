import { useEffect, useRef } from 'react'
import { Icon } from './Icon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Sheet({ title, onClose, children }) {
  const { t } = useLang()
  const sheetRef = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    sheetRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      // Keep Escape from reaching the view's window-level close handler.
      event.stopPropagation()
      onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [onClose])

  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={sheetRef}
      >
        <div className="grab" />
        <div className="sheet-head gut">
          <h2>{title}</h2>
          <button className="ibtn sm" type="button" aria-label={t('common.close')} onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="sheet-body gut">{children}</div>
      </div>
    </>
  )
}
