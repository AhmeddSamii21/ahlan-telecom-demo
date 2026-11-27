import { Icon } from '../components/Icon.jsx'
import NavRow from '../components/NavRow.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { serviceCategories } from '../data/serviceCategories.js'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Services() {
  const { push } = useApp()
  const { lang, t, pick } = useLang()

  return (
    <div className="page page-content gut stack">
      <h1 className="tab-title">{t('services.title')}</h1>

      <div className="svc-grid">
        {serviceCategories.map((service) => (
          <button
            key={service.id}
            className="svc"
            type="button"
            onClick={() => push({ name: "service", id: service.id })}
          >
            <i className={'ic lg t' + service.tint}>
              <Icon name={service.icon} size={24} />
            </i>
            <strong>{pick(service.label, lang)}</strong>
            <small>{pick(service.blurb, lang)}</small>
          </button>
        ))}
        <button className="svc" type="button" onClick={() => push({ name: "rewards" })}>
          <i className="ic lg t6">
            <Icon name="gift" size={24} />
          </i>
          <strong>{t('services.rewards')}</strong>
          <small>{t('services.rewardsSub')}</small>
        </button>
      </div>

      <SectionHeader title={t('services.myLine')} />
      <div className="card list">
        <NavRow
          icon="chart"
          tint={1}
          title={t('services.usageTitle')}
          sub={t('services.usageSub')}
          onClick={() => push({ name: "usage" })}
        />
        <NavRow
          icon="sliders"
          tint={2}
          title={t('services.planTitle')}
          sub={t('services.planSub')}
          onClick={() => push({ name: "plan" })}
        />
        <NavRow
          icon="bell"
          tint={3}
          title={t('services.notifsTitle')}
          sub={t('services.notifsSub')}
          onClick={() => push({ name: "notifications" })}
        />
      </div>
    </div>
  )
}
