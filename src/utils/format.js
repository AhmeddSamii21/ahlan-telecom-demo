export function formatBalance(value) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

export function formatNumber(n) {
  return n.toLocaleString('en-US')
}

export function formatEGP(n) {
  return 'EGP ' + (Number.isInteger(n) ? n.toLocaleString('en-US') : formatBalance(n))
}

export function formatPhone(n) {
  const digits = String(n)
  return digits.slice(0, 3) + ' ' + digits.slice(3, 7) + ' ' + digits.slice(7)
}
