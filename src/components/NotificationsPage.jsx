import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotificationsPage() {
  const { notifs, unread, markAllRead, markRead, clearNotifs, push, goTab, pop } = useApp()
  const { lang, t, pick } = useLang()

  const open = (item) => {
    markRead(item.id)
    if (item.go === 'usage') push({ name: 'usage' })
    else if (item.go === 'rewards') push({ name: 'rewards' })
    else if (item.go === 'offers') goTab('offers')
    else if (item.go === 'payments') goTab('payments')
  }

  return (
    <Page
      title={t('notifs.title')}
      onBack={pop}
      right={notifs.length > 0 ? (
        <button className="link" type="button" disabled={unread === 0} onClick={markAllRead}>
          {t('notifs.markAll')}
        </button>
      ) : undefined}
    >
      {notifs.length === 0 ? (
        <Empty
          icon="bell"
          title={t('notifs.emptyTitle')}
          body={t('notifs.emptyBody')}
        />
      ) : (
        <>
          <ul className="card list">
            {notifs.map((item) => (
              <li key={item.id}>
                <button
                  className={'row notif' + (item.read ? '' : ' unread')}
                  type="button"
                  onClick={() => open(item)}
                >
                  <span className="ic t2">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="row-main">
                    <strong>{pick(item.title, lang)}</strong>
                    <small>{pick(item.body, lang)}</small>
                    <small className="when">{pick(item.when, lang)}</small>
                  </span>
                  {!item.read && <span className="udot" aria-label={t('notifs.unread')} />}
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-soft btn-sm self" type="button" onClick={clearNotifs}>
            <Icon name="trash" size={16} />
            {t('notifs.clearAll')}
          </button>
        </>
      )}
    </Page>
  )
}
