const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function Meter({ value, max, tone }) {
  return (
    <div
      className="meter"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <i className={tone} style={{ width: clamp(value / max * 100, 0, 100) + '%' }} />
    </div>
  )
}
