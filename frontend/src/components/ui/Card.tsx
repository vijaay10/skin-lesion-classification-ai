import { type ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

/** Standard surface used across the app (border + rounded + themed background). */
export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900 ${className}`}
    >
      {children}
    </div>
  )
}
