import { useState } from 'react'
import { Icon } from './Icon.jsx'
import Page from './Page.jsx'
import Empty from './Empty.jsx'
import SectionHeader from './SectionHeader.jsx'
import ConfirmSheet from './ConfirmSheet.jsx'
import { useApp } from '../state/AppContext.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { rewards } from '../data/rewards.js'
import { formatNumber } from '../utils/format.js'
import { getTierInfo } from '../utils/loyalty.js'

export default function RewardsPage() {
  const { account, pop, openRecharge, redeem } = useApp()
  const { lang, t, pick } = useLang()
  const [chosen, setChosen] = useState(null)
  const { tier, next, toNext, pct } = getTierInfo(account.points)

  return (
    <Page title={t('rewards.title')} onBack={pop}>
      <div className="desk-cols reward-layout">
        <div className="reward-intro">
          <section className="loyal big" aria-label={t('rewards.loyaltyAria')}>
            <span className="bub b1" />
            <span className="bub b2" />
            <span className="bub b3" />

            <span className="eyebrow">
              <Icon name="star" size={14} />
              {t('home.member', { tier: pick(tier, lang) })}
            </span>
            <div className="loyal-pts">
              <b data-testid="points">{formatNumber(account.points)}</b>
              <span>{t('common.points')}</span>
            </div>
            {next ? (
              <div className="loyal-prog">
                <div className="meter on-dark">
                  <i style={{ width: pct * 100 + '%' }} />
                </div>
                <small>{t('home.toNext', { n: formatNumber(toNext), tier: pick(next, lang) })}</small>
              </div>
            ) : (
              <small>{t('home.topTier')}</small>
            )}
          </section>

          <button className="earn card" type="button" onClick={openRecharge}>
            <span className="ic t6">
              <Icon name="plus" size={20} />
            </span>
            <span className="row-main">
              <strong>{t('rewards.earnTitle')}</strong>
              <small>{t('rewards.earnBody')}</small>
            </span>
            <Icon name="chev-r" size={18} />
          </button>
        </div>

        <div className="reward-details">
          <SectionHeader title={t('rewards.redeem')} />
          <ul className="card list">
            {rewards.map((reward) => {
              const enabled = account.points >= reward.cost
              return (
                <li className="row" key={reward.id}>
                  <span className="ic t2">
                    <Icon name={reward.icon} size={20} />
                  </span>
                  <span className="row-main">
                    <strong>{pick(reward.title, lang)}</strong>
                    <small>{pick(reward.sub, lang)}</small>
                  </span>
                  <button
                    className={'btn btn-sm' + (enabled ? ' btn-primary' : ' btn-soft')}
                    type="button"
                    disabled={!enabled}
                    aria-label={t('rewards.redeemAria', {
                      title: pick(reward.title, lang),
                      cost: reward.cost
                    })}
                    onClick={() => setChosen(reward)}
                  >
                    {enabled
                      ? t('rewards.cost', { n: formatNumber(reward.cost) })
                      : t('rewards.need', { n: formatNumber(reward.cost - account.points) })}
                  </button>
                </li>
              )
            })}
          </ul>

          <SectionHeader title={t('rewards.myRewards')} />
          {account.redeemed.length === 0 ? (
            <Empty
              icon="gift"
              title={t('rewards.emptyTitle')}
              body={t('rewards.emptyBody')}
            />
          ) : (
            <ul className="card list">
              {account.redeemed.map((item) => (
                <li className="row" key={item.id}>
                  <span className="ic t3">
                    <Icon name="ticket" size={20} />
                  </span>
                  <span className="row-main">
                    <strong>{pick(item.title, lang)}</strong>
                    <small>{pick(item.when, lang)}</small>
                  </span>
                  <code className="code">{item.code}</code>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {chosen && (
        <ConfirmSheet
          title={t('rewards.confirmTitle')}
          rows={[
            [t('rewards.labelReward'), pick(chosen.title, lang)],
            [t('rewards.labelCost'), t('rewards.cost', { n: formatNumber(chosen.cost) })],
            [t('rewards.labelAfter'), t('rewards.cost', { n: formatNumber(account.points - chosen.cost) })]
          ]}
          confirmLabel={t('rewards.confirmLabel')}
          onClose={() => setChosen(null)}
          onConfirm={() => {
            redeem(chosen)
            setChosen(null)
          }}
        />
      )}
    </Page>
  )
}
