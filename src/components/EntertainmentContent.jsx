import { useState } from 'react'
import { Icon } from './Icon.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { entertainment } from '../data/entertainment.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { formatEGP } from '../utils/format.js'

export default function EntertainmentContent() {
  const { account, subscribe, cancelSub } = useApp()
  const { lang, t, pick } = useLang()
  const [chosenId, setChosenId] = useState(null)
  const chosen = entertainment.find((item) => item.id === chosenId)

  return (
    <div className="stack">
      <p className="note">
        <Icon name="info" size={18} />
        <span> {t('ent.note')}</span>
      </p>

      <div className="sub-list">
        {entertainment.map((item) => {
          const active = account.subs.includes(item.id)
          return (
            <section className="card sub-card" key={item.id}>
              <span className="ic lg t3">
                <Icon name={item.icon} size={24} />
              </span>
              <span className="row-main">
                <strong>{pick(item.title, lang)}</strong>
                <small>{pick(item.sub, lang)}</small>
                <small className="price">{t('ent.month', { amount: formatEGP(item.price) })}</small>
              </span>
              {active ? (
                <>
                  <button
                    className="btn btn-soft btn-sm"
                    type="button"
                    onClick={() => cancelSub(item.id)}
                  >
                    {t('ent.cancel')}
                  </button>
                  <span className="active-tag">{t('ent.active')}</span>
                </>
              ) : (
                <button
                  className="btn btn-primary btn-sm"
                  type="button"
                  onClick={() => setChosenId(item.id)}
                >
                  {t('ent.subscribe')}
                </button>
              )}
            </section>
          )
        })}
      </div>

      {chosen && (
        <ConfirmSheet
          title={t('ent.confirmTitle')}
          rows={[
            [t('ent.labelService'), pick(chosen.title, lang)],
            [t('ent.labelPrice'), t('ent.month', { amount: formatEGP(chosen.price) })],
            [t('ent.firstCharge'), t('ent.today')]
          ]}
          cost={chosen.price}
          confirmLabel={t('ent.pay', { amount: formatEGP(chosen.price) })}
          note={t('ent.confirmNote')}
          onConfirm={() => {
            if (subscribe(chosen.id)) setChosenId(null)
          }}
          onClose={() => setChosenId(null)}
        />
      )}
    </div>
  )
}
