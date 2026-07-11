import { motion } from 'framer-motion'
import { Clock, Cpu, Gauge, Lightbulb } from 'lucide-react'
import { useState } from 'react'
import ConfidenceRing from '../components/ConfidenceRing'
import Disclaimer from '../components/Disclaimer'
import ProbabilityChart from '../components/ProbabilityChart'
import RiskBadge from '../components/RiskBadge'
import { ResultSkeleton } from '../components/Skeleton'
import Uploader from '../components/Uploader'
import { useToast } from '../context/ToastContext'
import { predictImage } from '../lib/api'
import type { PredictionResponse } from '../types'

export default function Analyze() {
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PredictionResponse | null>(null)
  const { notify } = useToast()

  async function handleFile(file: File, url: string) {
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev) // free the previous preview blob
      return url
    })
    setResult(null)
    setLoading(true)
    try {
      const data = await predictImage(file)
      setResult(data)
      notify('success', `Prediction: ${data.prediction}`)
    } catch {
      notify('error', 'Prediction failed. Is the backend running on :8000?')
    } finally {
      setLoading(false)
    }
  }

  function clear() {
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    setResult(null)
    setLoading(false)
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analyze a Lesion</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Upload a dermatoscopic image to run the classifier.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <Uploader onFile={handleFile} onClear={clear} preview={preview} loading={loading} />
          <div className="mt-6">
            <Disclaimer />
          </div>
        </div>

        <div>
          {loading && <ResultSkeleton />}

          {!loading && !result && (
            <div className="grid h-full min-h-[20rem] place-items-center rounded-3xl border border-dashed border-slate-300 text-center dark:border-slate-700">
              <div className="px-6">
                <Gauge className="mx-auto mb-3 text-slate-300 dark:text-slate-700" size={40} />
                <p className="text-slate-500 dark:text-slate-400">
                  Your prediction will appear here.
                </p>
              </div>
            </div>
          )}

          {!loading && result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-center sm:text-left">
                    <RiskBadge risk={result.risk} />
                    <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                      {result.prediction}
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Class code: {result.code.toUpperCase()}
                    </p>
                  </div>
                  <ConfidenceRing value={result.confidence} />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-center dark:border-slate-800">
                  <Stat icon={Clock} label="Time" value={`${result.prediction_time_ms} ms`} />
                  <Stat icon={Cpu} label="Model" value={result.model_version} />
                  <Stat icon={Gauge} label="Val acc" value={`${result.val_accuracy}%`} />
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
                  Probability Distribution
                </h3>
                <ProbabilityChart data={result.top5} />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                  <Lightbulb size={18} className="text-amber-500" /> What does this mean?
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {result.description}
                </p>
                <p className="mt-3 rounded-xl bg-brand-500/10 p-3 text-sm font-medium text-brand-700 dark:text-brand-300">
                  Recommendation: {result.recommendation}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div>
      <Icon className="mx-auto mb-1 text-brand-500" size={16} />
      <p className="text-sm font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}
