import { motion } from 'framer-motion'
import { ImageUp, Loader2, RefreshCw, Trash2, UploadCloud } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useToast } from '../context/ToastContext'

interface Props {
  onFile: (file: File, previewUrl: string) => void
  onClear: () => void
  preview: string | null
  loading: boolean
}

const ACCEPT = ['image/png', 'image/jpeg', 'image/jpg']

export default function Uploader({ onFile, onClear, preview, loading }: Props) {
  const [drag, setDrag] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { notify } = useToast()

  const handleFile = useCallback(
    (file?: File | null) => {
      if (!file) return
      if (!ACCEPT.includes(file.type)) {
        notify('error', 'Please upload a PNG or JPEG image.')
        return
      }
      if (file.size > 10 * 1024 * 1024) {
        notify('error', 'Image must be under 10 MB.')
        return
      }
      onFile(file, URL.createObjectURL(file))
    },
    [notify, onFile],
  )

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT.join(',')}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {!preview ? (
        <motion.div
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            handleFile(e.dataTransfer.files?.[0])
          }}
          onClick={() => inputRef.current?.click()}
          whileHover={{ scale: 1.005 }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed px-6 py-16 text-center transition ${
            drag
              ? 'border-brand-500 bg-brand-500/5'
              : 'border-slate-300 hover:border-brand-400 dark:border-slate-700'
          }`}
        >
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-teal-500/15 text-brand-500">
            <UploadCloud size={30} />
          </span>
          <div>
            <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
              Drag &amp; drop a dermatoscopic image
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              or <span className="font-medium text-brand-500">browse files</span> &middot; PNG, JPG
              up to 10 MB
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
          <img src={preview} alt="Uploaded lesion" className="h-80 w-full object-cover" />
          {loading && (
            <div className="absolute inset-0 grid place-items-center bg-slate-950/50 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-3 text-white">
                <Loader2 className="animate-spin" size={34} />
                <span className="text-sm font-medium">Analyzing image&hellip;</span>
              </div>
            </div>
          )}
          <div className="absolute right-3 top-3 flex gap-2">
            <button
              onClick={() => inputRef.current?.click()}
              disabled={loading}
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-slate-700 shadow transition hover:bg-white disabled:opacity-50"
            >
              <RefreshCw size={16} />
            </button>
            <button
              onClick={onClear}
              disabled={loading}
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-rose-500 shadow transition hover:bg-white disabled:opacity-50"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
      {!preview && (
        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ImageUp size={14} /> Images are processed in-memory and never stored.
        </p>
      )}
    </div>
  )
}
