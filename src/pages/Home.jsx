import LoyaltyCard from '../components/home/LoyaltyCard.jsx'
import QuickServices from '../components/home/QuickServices.jsx'
import BalanceCard from '../components/home/BalanceCard.jsx'
import OffersSection from '../components/home/OffersSection.jsx'
import ActivitySection from '../components/home/ActivitySection.jsx'

export default function Home() {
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
          Demo app with sample data. Not affiliated with any operator.
        </p>
      </div>
    </div>
  )
}
