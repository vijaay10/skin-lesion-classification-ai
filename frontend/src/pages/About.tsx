import { motion } from 'framer-motion'
import { Boxes, GitBranch, Rocket } from 'lucide-react'

const stack = [
  'PyTorch',
  'FastAPI',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Docker',
  'Vite',
  'Recharts',
]
const skills = [
  'Deep Learning',
  'Computer Vision',
  'Transfer Learning',
  'Model Serving',
  'REST APIs',
  'Frontend Engineering',
  'MLOps',
  'Git',
]

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">About This Project</h1>
      </motion.div>

      <div className="mt-6 space-y-6 text-slate-600 dark:text-slate-300">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-2 text-slate-900 dark:text-white">
            <Rocket size={18} className="text-brand-500" />
            <h2 className="text-lg font-semibold">Motivation</h2>
          </div>
          <p className="text-sm leading-relaxed">
            Skin cancer is among the most common cancers, and early detection dramatically improves
            outcomes. This project explores how a deep-learning model can support first-look triage
            of dermatoscopic images &mdash; classifying lesions into 7 diagnostic categories with a
            full, honest evaluation.
          </p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2 text-slate-900 dark:text-white">
            <Boxes size={18} className="text-brand-500" />
            <h2 className="text-lg font-semibold">Tech Stack</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {stack.map((s) => (
              <span
                key={s}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2 text-slate-900 dark:text-white">
            <GitBranch size={18} className="text-brand-500" />
            <h2 className="text-lg font-semibold">Skills Demonstrated</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded-full bg-gradient-to-r from-brand-500/10 to-teal-500/10 px-3 py-1 text-sm font-medium text-brand-700 dark:text-brand-300"
              >
                {s}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
