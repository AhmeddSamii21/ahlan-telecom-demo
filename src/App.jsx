import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import Sidebar from './components/Sidebar.jsx'
import ViewHost from './components/ViewHost.jsx'
import Home from './pages/Home.jsx'
import Offers from './pages/Offers.jsx'
import Payments from './pages/Payments.jsx'
import Services from './pages/Services.jsx'
import More from './pages/More.jsx'
import RechargeSheet from './components/RechargeSheet.jsx'
import Toast from './components/Toast.jsx'
import { navTabs } from './data/navTabs.js'
import { useApp } from './state/AppContext.jsx'
import { useLang } from './i18n/LanguageContext.jsx'

export default function App() {
  const { tab, goTab, rechargeOpen } = useApp()
  const { lang, pick } = useLang()
  const activeTab = navTabs.find((item) => item.id === tab)

  return (
    <div className="stage">
      <div className="phone">
        <div className="app">
          <Sidebar activeId={tab} onSelect={goTab} />
          <Header />
          <div className="tab-scroll">
            {tab === 'home' ? (
              <Home />
            ) : tab === 'offers' ? (
              <Offers />
            ) : tab === 'payments' ? (
              <Payments />
            ) : tab === 'services' ? (
              <Services />
            ) : tab === 'more' ? (
              <More />
            ) : (
              <div className="page">
                <h2 className="tab-title">{pick(activeTab?.label, lang)}</h2>
              </div>
            )}
          </div>
          <BottomNav activeId={tab} onSelect={goTab} />
          {rechargeOpen && <RechargeSheet />}
          <ViewHost />
          <Toast />
        </div>
      </div>
    </div>
  )
}
