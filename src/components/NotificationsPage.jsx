import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import { useApp } from '../state/AppContext.jsx'

export default function NotificationsPage() {
  const { notifs, unread, markAllRead, markRead, clearNotifs, push, goTab, pop } = useApp()

  const open = (item) => {
    markRead(item.id)
    if (item.go === 'usage') push({ name: 'usage' })
    else if (item.go === 'rewards') push({ name: 'rewards' })
    else if (item.go === 'offers') goTab('offers')
    else if (item.go === 'payments') goTab('payments')
  }

  return (
    <Page
      title="Notifications"
      onBack={pop}
      right={notifs.length > 0 ? (
        <button className="link" type="button" disabled={unread === 0} onClick={markAllRead}>
          Mark all read
        </button>
      ) : undefined}
    >
      {notifs.length === 0 ? (
        <Empty
          icon="bell"
          title="You're all caught up"
          body="New alerts about your balance, bills and offers will appear here."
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
                    <strong>{item.title}</strong>
                    <small>{item.body}</small>
                    <small className="when">{item.when}</small>
                  </span>
                  {!item.read && <span className="udot" aria-label="Unread" />}
                </button>
              </li>
            ))}
          </ul>
          <button className="btn btn-soft btn-sm self" type="button" onClick={clearNotifs}>
            <Icon name="trash" size={16} />
            Clear all
          </button>
        </>
      )}
    </Page>
  )
}
