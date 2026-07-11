import { ShieldAlert } from 'lucide-react'
import { DISCLAIMER } from '../lib/constants'

export default function Disclaimer() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
      <ShieldAlert className="mt-0.5 shrink-0 text-amber-500" size={20} />
      <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-200">
        <span className="font-semibold">Not medical advice. </span>
        {DISCLAIMER}
      </p>
    </div>
  )
}
