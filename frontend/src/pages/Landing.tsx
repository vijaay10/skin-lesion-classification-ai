import { motion } from 'framer-motion'
import {
  ArrowRight,
  Brain,
  HeartPulse,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Upload,
  Zap,
} from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { VAL_ACCURACY } from '../lib/constants'

const features = [
  {
    icon: Zap,
    title: 'Fast Prediction',
    description: 'Real-time inference returns a result in milliseconds on CPU or GPU.',
  },
  {
    icon: Brain,
    title: 'Deep Learning',
    description: 'A ResNet-50 CNN fine-tuned on 10,015 dermatoscopic images.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    description: 'Images are processed in-memory and never stored or shared.',
  },
  {
    icon: Stethoscope,
    title: 'Decision Support',
    description: 'Confidence scores and probabilities to support clinical triage.',
  },
]

const steps = [
  { icon: Upload, title: 'Upload', text: 'Drop a dermatoscopic image (PNG or JPG).' },
  {
    icon: ScanLine,
    title: 'AI Analysis',
    text: 'The model preprocesses and classifies the lesion.',
  },
  {
    icon: HeartPulse,
    title: 'Prediction',
    text: 'Get the class, confidence and probability breakdown.',
  },
]

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
              <Sparkles size={13} /> Powered by Deep Learning &middot; {VAL_ACCURACY}% val accuracy
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              AI Skin Lesion{' '}
              <span className="bg-gradient-to-r from-brand-500 to-teal-500 bg-clip-text text-transparent">
                Analyzer
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Upload a dermatoscopic image and get an instant classification across 7 skin-lesion
              categories, with confidence scores and an explanation. Built to support first-look
              triage.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/analyze">
                <Upload size={17} /> Upload Image
              </Button>
              <Button to="/model" variant="secondary">
                View Model Details <ArrowRight size={16} />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="animate-float rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-card backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 flex items-center gap-3 rounded-2xl bg-gradient-to-br from-brand-500 to-teal-500 p-5 text-white">
                  <ScanLine size={28} />
                  <div>
                    <p className="text-sm/none opacity-80">Predicted</p>
                    <p className="text-xl font-bold">Melanocytic Nevi</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-400">Confidence</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">92.3%</p>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xs text-slate-400">Inference</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">41 ms</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionHeading
          title="Why DermaScan AI"
          subtitle="Engineering built for reliability and clarity."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 0.08} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <SectionHeading title="How It Works" subtitle="Three steps from image to insight." />
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="absolute right-5 top-4 text-5xl font-black text-slate-100 dark:text-slate-800">
                {i + 1}
              </span>
              <span className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                <s.icon size={22} />
              </span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button to="/analyze">
            Try it now <ArrowRight size={16} />
          </Button>
        </div>
      </section>
    </div>
  )
}
