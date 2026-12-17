import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Download } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { pricingPackages } from '../../data/pricing'

export default function HeroSection() {
  const [selectedPkgId, setSelectedPkgId] = useState('ecommerce-admin')
  const activePkg =
    pricingPackages.find((pkg) => pkg.id === selectedPkgId) || pricingPackages[1]

  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
      {/* Restrained directional studio lighting */}
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[#087BFF]/14 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-10 bottom-0 h-[320px] w-[320px] rounded-full bg-[#8B5CF6]/12 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#00D9FF] uppercase"
          >
            <span className="h-px w-8 bg-[#087BFF]" aria-hidden="true" />
            <span>{siteConfig.statement}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.7rem] lg:leading-[1.08]"
          >
            Transform Your Ideas Into{' '}
            <span className="text-gradient-brand">Digital Reality.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#AAB4C8] sm:text-lg"
          >
            We build powerful websites, e-commerce platforms and innovative technology solutions
            that help businesses grow in the digital world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Link
              to="/services"
              className="glow-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white sm:text-base"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="glow-btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white sm:text-base"
            >
              Get a Free Consultation
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-[#AAB4C8]"
          >
            <span>React &amp; Vite Engineering</span>
            <span>E-Commerce &amp; Razorpay Flows</span>
            <span>Custom Dashboards &amp; 3D Web</span>
          </motion.div>
        </div>

        {/* Interactive Package Scope Explorer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-white/12 bg-[#080E20]/95 p-6 shadow-[0_24px_60px_rgba(2,6,23,0.7)] sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#AAB4C8] uppercase">
                  Interactive Scope Explorer
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Compare Packages &amp; Estimates
                </p>
              </div>
              <Link
                to="/quotation?mode=all"
                className="text-xs font-semibold text-[#00D9FF] transition hover:text-white"
              >
                All PDFs &rarr;
              </Link>
            </div>

            {/* Package Tabs */}
            <div
              className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl border border-white/10 bg-[#050816] p-1"
              role="tablist"
              aria-label="Select package tier"
            >
              {pricingPackages.map((pkg) => {
                const isSelected = pkg.id === activePkg.id
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`rounded-lg py-2 text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-[#087BFF] text-white shadow-sm'
                        : 'text-[#AAB4C8] hover:text-white'
                    }`}
                  >
                    {pkg.name}
                  </button>
                )
              })}
            </div>

            {/* Selected Package Summary */}
            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] text-[#00D9FF]">
                    {activePkg.packageCode}
                  </span>
                  <h2 className="text-xl font-bold text-white">{activePkg.name}</h2>
                </div>
                <span className="font-['Space_Grotesk'] text-lg font-bold text-[#00D9FF] sm:text-xl">
                  {activePkg.price}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#AAB4C8]">
                {activePkg.subtitle}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {activePkg.breakdown.slice(0, 4).map((row) => (
                  <li
                    key={row.item}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="flex items-center gap-2 text-[#CBD5E1]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                      <span className="line-clamp-1">{row.item}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-white">
                      {row.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <Link
                to={`/quotation?package=${activePkg.id}`}
                className="glow-btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download {activePkg.name} Quote PDF
              </Link>
              <Link
                to="/pricing"
                className="rounded-xl border border-white/12 px-4 py-2.5 text-xs font-semibold text-[#AAB4C8] transition hover:border-white/30 hover:text-white"
              >
                Full Details
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
