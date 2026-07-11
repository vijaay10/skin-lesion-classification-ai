import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-5 text-center">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <p className="bg-gradient-to-r from-brand-500 to-teal-500 bg-clip-text text-8xl font-black text-transparent">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          The page you are looking for does not exist.
        </p>
        <Button to="/" className="mt-6">
          <Home size={16} /> Back home
        </Button>
      </motion.div>
    </div>
  )
}
