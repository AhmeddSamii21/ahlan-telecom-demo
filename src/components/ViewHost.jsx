import { useEffect } from 'react'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { offers } from '../data/offers.js'
import { serviceCategories } from '../data/serviceCategories.js'
import OfferDetails from './OfferDetails.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import PaymentsContent from './PaymentsContent.jsx'
import RewardsPage from './RewardsPage.jsx'
import NotificationsPage from './NotificationsPage.jsx'
import UsagePage from './UsagePage.jsx'
import PlanPage from './PlanPage.jsx'
import CartPage from './CartPage.jsx'
import ShoppingContent from './ShoppingContent.jsx'
import UtilitiesContent from './UtilitiesContent.jsx'
import EntertainmentContent from './EntertainmentContent.jsx'
import SupportContent from './SupportContent.jsx'
import SearchPage from './SearchPage.jsx'

export default function ViewHost() {
  const { views, pop } = useApp()
  const { lang, t, pick } = useLang()
  const view = views[views.length - 1]

  useEffect(() => {
    if (!view) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      // A sheet handles its own Escape; let it close before the view underneath.
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return
      pop()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [view, pop])

  if (!view) return null

  if (view.name === 'offer') {
    const offer = offers.find((item) => item.id === view.id)
    return (
      <div className="view-host">
        <OfferDetails key={view.id} offer={offer} />
      </div>
    )
  }

  if (view.name === 'rewards') {
    return (
      <div className="view-host">
        <RewardsPage />
      </div>
    )
  }

  if (view.name === 'notifications') {
    return (
      <div className="view-host">
        <NotificationsPage />
      </div>
    )
  }

  if (view.name === 'usage') {
    return (
      <div className="view-host">
        <UsagePage />
      </div>
    )
  }

  if (view.name === 'plan') {
    return (
      <div className="view-host">
        <PlanPage />
      </div>
    )
  }

  if (view.name === 'cart') {
    return (
      <div className="view-host">
        <CartPage />
      </div>
    )
  }

  if (view.name === 'search') {
    return (
      <div className="view-host">
        <SearchPage />
      </div>
    )
  }

  if (view.name === 'service') {
    const category = serviceCategories.find((item) => item.id === view.id)

    return (
      <div className="view-host">
        <Page title={pick(category.label, lang)} onBack={pop}>
          {view.id === 'payments' ? (
            <PaymentsContent />
          ) : view.id === 'shopping' ? (
            <ShoppingContent />
          ) : view.id === 'utilities' ? (
            <UtilitiesContent />
          ) : view.id === 'entertainment' ? (
            <EntertainmentContent />
          ) : view.id === 'support' ? (
            <SupportContent />
          ) : (
            <Empty
              icon={category.icon}
              title={t('common.comingSoon')}
              body={t('common.serviceBeingBuilt')}
            />
          )}
        </Page>
      </div>
    )
  }

  const title = t(
    `common.view.${view.name}`,
    {},
    view.name.charAt(0).toUpperCase() + view.name.slice(1)
  )

  return (
    <div className="view-host">
      <Page title={title} onBack={pop}>
        <Empty
          icon="info"
          title={t('common.comingSoon')}
          body={t('common.beingBuilt')}
        />
      </Page>
    </div>
  )
}
