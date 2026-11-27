import { tiers } from '../data/tiers.js'

export function getTierInfo(points) {
  let index = 0
  tiers.forEach((tier, i) => {
    if (points >= tier.from) index = i
  })

  const tier = tiers[index]
  const next = tiers[index + 1]

  if (!next) {
    return { tier: tier.name, next: null, toNext: 0, pct: 1 }
  }

  return {
    tier: tier.name,
    next: next.name,
    toNext: next.from - points,
    pct: (points - tier.from) / (next.from - tier.from)
  }
}
