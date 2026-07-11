import { RISK_STYLES } from '../lib/constants'

export default function RiskBadge({ risk }: { risk: string }) {
  const s = RISK_STYLES[risk] ?? RISK_STYLES.Unknown
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${s.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}
