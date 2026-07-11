import { Link } from 'react-router-dom'
import { type ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

interface Props {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: Variant
  className?: string
  type?: 'button' | 'submit'
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition'
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-gradient-to-r from-brand-500 to-teal-500 text-white shadow-glow hover:opacity-90',
  secondary:
    'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800',
}

/** Polymorphic button: renders a router Link, an anchor, or a native button. */
export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: Props) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`
  if (to)
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
