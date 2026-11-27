import LoyaltyCard from '../components/home/LoyaltyCard.jsx'
import QuickServices from '../components/home/QuickServices.jsx'
import BalanceCard from '../components/home/BalanceCard.jsx'
import OffersSection from '../components/home/OffersSection.jsx'
import ActivitySection from '../components/home/ActivitySection.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Home() {
  const { t } = useLang()

  return (
    <div className="page">
      <div className="home">
        <div className="home-loyalty">
          <LoyaltyCard />
        </div>
        <div className="home-quick">
          <QuickServices />
        </div>
        <div className="home-balance">
          <BalanceCard />
        </div>
        <div className="home-offers">
          <OffersSection />
        </div>
        <div className="home-activity">
          <ActivitySection />
        </div>
        <p className="home-foot fine center">
          {t('home.footer')}
        </p>
      </div>
    </div>
  )
}
