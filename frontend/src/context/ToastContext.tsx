import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, XCircle, Info } from 'lucide-react'
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type ToastType = 'success' | 'error' | 'info'
interface Toast {
  id: number
  type: ToastType
  message: string
}
interface ToastCtx {
  notify: (type: ToastType, message: string) => void
}

const Ctx = createContext<ToastCtx>({ notify: () => {} })

const ICONS = { success: CheckCircle2, error: XCircle, info: Info }
const COLORS = {
  success: 'border-teal-500/40 text-teal-500',
  error: 'border-rose-500/40 text-rose-500',
  info: 'border-brand-500/40 text-brand-500',
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const notify = useCallback((type: ToastType, message: string) => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, type, message }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000)
  }, [])

  return (
    <Ctx.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = ICONS[t.type]
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 60, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 60, scale: 0.9 }}
                className={`flex items-center gap-3 rounded-xl border bg-white/90 px-4 py-3 shadow-card backdrop-blur dark:bg-slate-800/90 ${COLORS[t.type]}`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-100">
                  {t.message}
                </span>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx)
