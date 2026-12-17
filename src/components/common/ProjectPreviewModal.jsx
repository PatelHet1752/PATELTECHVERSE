import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Info, Layers, X } from 'lucide-react'

export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#00D9FF]/35 bg-[#0B1225] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#050816]/80 text-[#AAB4C8] transition hover:border-[#00D9FF]/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 pr-12">
              <span className="rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-3 py-1 text-xs font-semibold text-[#00D9FF]">
                {project.demoLabel}
              </span>
              <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 text-xs font-medium text-[#C4B5FD]">
                {project.category}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#050816]">
              <img
                src={project.image}
                alt={project.alt}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#087BFF]/25 bg-[#087BFF]/10 px-4 py-3 text-xs text-[#AAB4C8] sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
              <span>
                <strong className="text-white">Concept / Demonstration Project:</strong> This
                showcase illustrates Patel Tech Verse&apos;s design and engineering capabilities and
                is not a past client engagement.
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#AAB4C8] sm:text-base">
              {project.overview}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white uppercase">
                  <CheckCircle2 className="h-4 w-4 text-[#00D9FF]" />
                  Demonstrated Capabilities
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#AAB4C8]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087BFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white uppercase">
                  <Layers className="h-4 w-4 text-[#8B5CF6]" />
                  Architecture Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#050816]/90 px-3 py-1.5 text-xs font-medium text-[#AAB4C8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-[#AAB4C8] transition hover:border-white/30 hover:text-white"
              >
                Close Preview
              </button>
              <Link
                to={`/contact?service=${encodeURIComponent(project.relatedService)}`}
                onClick={onClose}
                className="glow-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
              >
                Build Something Similar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
