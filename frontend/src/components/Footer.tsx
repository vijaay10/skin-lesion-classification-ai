import { Activity, Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Activity size={16} className="text-brand-500" />
          <span className="text-sm">DermaScan AI &middot; Research demo, not medical advice.</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-500 transition hover:text-slate-900 dark:hover:text-white"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 transition hover:text-slate-900 dark:hover:text-white"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
