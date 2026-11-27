export function getRemaining(account, plan) {
  const totals = {
    data: plan.data + account.extra.data,
    minutes: plan.minutes + account.extra.minutes,
    sms: plan.sms
  }
  const left = {
    data: Math.max(0, totals.data - account.used.data),
    minutes: Math.max(0, totals.minutes - account.used.minutes),
    sms: Math.max(0, totals.sms - account.used.sms)
  }
  return { totals, left }
}
