import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/siteConfig'

export default function BrandLogo({ className = '', showTagline = false }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded-lg ${className}`}
      aria-label={`${siteConfig.brandName} - Home`}
    >
      {siteConfig.logoUrl ? (
        <img
          src={siteConfig.logoUrl}
          alt={siteConfig.brandName}
          className="h-9 w-auto object-contain"
        />
      ) : (
        <span
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#087BFF]/45 bg-[#0B1225] font-['Space_Grotesk'] text-sm font-bold tracking-wider text-white shadow-[0_0_20px_rgba(8,123,255,0.28)] transition-all duration-300 group-hover:border-[#00D9FF]/80 group-hover:shadow-[0_0_24px_rgba(0,217,255,0.45)]"
          aria-hidden="true"
        >
          <span className="bg-gradient-to-br from-[#00D9FF] via-[#087BFF] to-[#8B5CF6] bg-clip-text text-transparent">
            PTV
          </span>
        </span>
      )}

      <span className="flex flex-col leading-none">
        <span className="font-['Space_Grotesk'] text-base font-bold tracking-[0.14em] text-white sm:text-lg">
          PATEL <span className="text-[#00D9FF]">TECH VERSE</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium tracking-[0.16em] text-[#AAB4C8] uppercase">
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  )
}
