import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { AppProvider } from './state/AppContext.jsx'
import './styles/tokens.css'
import './styles/base.css'
import './styles/shell.css'
import './styles/layout.css'
import './styles/buttons.css'
import './styles/home.css'
import './styles/activity.css'
import './styles/sheet.css'
import './styles/recharge.css'
import './styles/page.css'
import './styles/views.css'
import './styles/toggle.css'
import './styles/payments.css'
import './styles/services.css'
import './styles/shop.css'
import './styles/more.css'
import './styles/offers.css'
import './styles/rewards.css'
import './styles/notifications.css'
import './styles/usage-plan.css'
import './styles/toast.css'
import './styles/entertainment.css'
import './styles/support.css'
import './styles/search.css'

createRoot(document.getElementById('root')).render(
  <LanguageProvider>
    <AppProvider>
      <App />
    </AppProvider>
  </LanguageProvider>
)
