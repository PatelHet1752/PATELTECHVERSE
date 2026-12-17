import { useEffect, useState } from 'react'
import { Download, Eye } from 'lucide-react'
import { fetchQuotationStats, subscribeQuotationStats } from '../../utils/quotationStats'

export default function LiveQuotationStats({ className = '', showStorageHint = false }) {
  const [stats, setStats] = useState({
    views: 0,
    downloads: 0,
    isGlobalLive: false,
    loaded: false,
  })

  useEffect(() => {
    let active = true

    const load = async () => {
      const next = await fetchQuotationStats()
      if (active) {
        setStats({ ...next, loaded: true })
      }
    }

    load()
    const unsubscribe = subscribeQuotationStats((updated) => {
      if (active) {
        setStats({ ...updated, loaded: true })
      }
    })

    // Poll every 15s for live global updates across visitors
    const intervalId = window.setInterval(() => {
      if (!document.hidden) load()
    }, 15000)

    return () => {
      active = false
      unsubscribe()
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <div className={className}>
      <div className="inline-flex flex-wrap items-center gap-4 rounded-2xl border border-white/12 bg-[#080E20]/90 px-4 py-2.5 text-xs">
        <span className="inline-flex items-center gap-2 font-semibold text-white">
          <span
            className={`h-2 w-2 rounded-full ${
              stats.isGlobalLive ? 'animate-pulse bg-emerald-400' : 'bg-[#00D9FF]'
            }`}
            aria-hidden="true"
          />
          {stats.isGlobalLive ? 'Live' : 'Activity'}
        </span>

        <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

        <span className="inline-flex items-center gap-1.5 text-[#AAB4C8]">
          <Eye className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
          <strong className="font-mono text-white">
            {stats.loaded ? stats.views.toLocaleString('en-IN') : '—'}
          </strong>
          <span>Quotations Viewed</span>
        </span>

        <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

        <span className="inline-flex items-center gap-1.5 text-[#AAB4C8]">
          <Download className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
          <strong className="font-mono text-white">
            {stats.loaded ? stats.downloads.toLocaleString('en-IN') : '—'}
          </strong>
          <span>PDFs Downloaded</span>
        </span>
      </div>

      {showStorageHint && stats.loaded && !stats.isGlobalLive && (
        <p className="mt-2 text-[11px] text-[#AAB4C8]/85">
          Showing real device activity. Connect Upstash Redis / Vercel KV in Vercel Storage for
          global cross-visitor live tracking.
        </p>
      )}
    </div>
  )
}
