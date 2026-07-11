import { motion } from 'framer-motion'
import { BarChart3, Cpu } from 'lucide-react'
import RiskBadge from '../components/RiskBadge'
import { CLASSES, MODEL_DETAILS } from '../lib/constants'

export default function ModelDetails() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Model Details</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Architecture, training and performance.
        </p>
      </motion.div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            {MODEL_DETAILS.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs uppercase tracking-wide text-slate-400">{d.label}</p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">{d.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-500 to-teal-500 p-6 text-white shadow-glow">
          <Cpu size={26} />
          <p className="mt-4 text-sm opacity-80">Validation Accuracy</p>
          <p className="text-5xl font-extrabold">86.39%</p>
          <p className="mt-4 text-sm opacity-90">
            ResNet-50 fine-tuned on the HAM10000 dermatoscopic dataset with a leakage-free,
            lesion-grouped evaluation split.
          </p>
        </div>
      </div>

      {/* Classes */}
      <div className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
          Diagnostic Classes
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLASSES.map((c) => (
            <div
              key={c.code}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold uppercase text-slate-500 dark:bg-slate-800">
                  {c.code}
                </span>
                <RiskBadge risk={c.risk} />
              </div>
              <h3 className="mt-2 font-semibold text-slate-900 dark:text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{c.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Confusion matrix placeholder */}
      <div className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Confusion Matrix</h2>
        <div className="grid h-72 place-items-center rounded-3xl border border-dashed border-slate-300 text-center dark:border-slate-700">
          <div>
            <BarChart3 className="mx-auto mb-3 text-slate-300 dark:text-slate-700" size={40} />
            <p className="text-slate-500 dark:text-slate-400">
              Add your generated confusion-matrix image here.
            </p>
            <code className="mt-2 inline-block rounded bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">
              /reports/confusion_matrix.png
            </code>
          </div>
        </div>
      </div>

      {/* Future work */}
      <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
          Future Improvements
        </h2>
        <ul className="grid gap-2 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
          <li>&bull; Melanoma-threshold tuning for higher recall</li>
          <li>&bull; Test-time augmentation (TTA)</li>
          <li>&bull; EfficientNet / ConvNeXt backbones</li>
          <li>&bull; Probability calibration + uncertainty</li>
          <li>&bull; Grad-CAM explainability overlay</li>
          <li>&bull; External validation (ISIC / PH2)</li>
        </ul>
      </div>
    </div>
  )
}
