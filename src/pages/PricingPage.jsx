import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Check, Download, LayoutDashboard, Sparkles } from 'lucide-react'
import Seo from '../components/common/Seo'
import LiveQuotationStats from '../components/common/LiveQuotationStats'
import { Reveal, SectionHeading } from '../components/common/MotionPrimitives'
import { pricingConditions, pricingPackages } from '../data/pricing'

export default function PricingPage() {
  return (
    <>
      <Seo
        title="Pricing"
        path="/pricing"
        description="Transparent web development and e-commerce packages from Patel Tech Verse: Basic, Standard, Premium, and Custom packages tailored to your business goals."
      />

      {/* Header */}
      <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Transparent Packages"
            title="Clear Pricing for Every"
            highlight="Digital Goal"
            description="Choose a structured package tailored to your launch stage, or request a custom scope for bespoke interactive experiences."
          />

          <Reveal delay={0.08} className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/quotation"
              className="glow-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Open Instant Quotation PDF Generator
            </Link>
            <Link
              to="/quotation?mode=all"
              className="glow-btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4 text-[#00D9FF]" />
              All Quotations &amp; Price Distribution
            </Link>
          </Reveal>

          <div className="mt-5 flex justify-center">
            <LiveQuotationStats />
          </div>
        </div>
      </section>

      {/* Four Main Packages */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
            {pricingPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.06}>
                <article
                  className={`relative flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 transition duration-300 ${
                    pkg.featured
                      ? 'border-2 border-[#00D9FF] bg-gradient-to-b from-[#0B1225] via-[#0B1225] to-[#050816] shadow-[0_0_40px_rgba(0,217,255,0.2)]'
                      : 'glass-panel glass-card-hover'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#00D9FF] uppercase">
                        {pkg.packageCode}
                      </span>
                      {pkg.hasAdminPanel && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#087BFF] to-[#00D9FF] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
                          <LayoutDashboard className="h-3 w-3" />
                          Admin Panel
                        </span>
                      )}
                      {pkg.isCustomQuote && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#C4B5FD] uppercase">
                          <Sparkles className="h-3 w-3" />
                          3D Interactive
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-white">{pkg.name}</h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#AAB4C8]">{pkg.subtitle}</p>

                    <div className="mt-5 border-y border-white/10 py-4">
                      <div className="font-['Space_Grotesk'] text-2xl font-bold text-white sm:text-[1.7rem]">
                        {pkg.price}
                      </div>
                    </div>

                    {pkg.hasAdminPanel && (
                      <div className="mt-4 rounded-xl border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-3.5 py-2.5 text-xs font-semibold text-[#00D9FF]">
                        Full Administrative Dashboard Included
                      </div>
                    )}

                    {pkg.includesPrefix && (
                      <p className="mt-4 text-xs font-semibold text-white">{pkg.includesPrefix}</p>
                    )}

                    <ul className="mt-4 space-y-2.5">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-[#AAB4C8]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {pkg.note && (
                      <p className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                        {pkg.note}
                      </p>
                    )}

                    {pkg.breakdown && (
                      <details className="mt-5 rounded-xl border border-white/10 bg-[#050816]/75 p-3.5 text-xs">
                        <summary className="cursor-pointer font-semibold text-[#00D9FF] select-none">
                          View Price Distribution by Requirement
                        </summary>
                        <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
                          {pkg.breakdown.map((row) => (
                            <li
                              key={row.item}
                              className="flex items-start justify-between gap-2 text-[#AAB4C8]"
                            >
                              <span>{row.item}</span>
                              <span className="shrink-0 font-semibold text-white">
                                {row.amount}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>

                  <div className="mt-8 space-y-2.5 pt-2">
                    <Link
                      to={pkg.ctaLink}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition ${
                        pkg.featured
                          ? 'glow-btn-primary'
                          : pkg.isCustomQuote
                            ? 'border border-[#8B5CF6]/60 bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/35 hover:shadow-[0_0_24px_rgba(139,92,246,0.35)]'
                            : 'glow-btn-secondary'
                      }`}
                    >
                      {!pkg.isCustomQuote && <Download className="h-4 w-4" />}
                      {pkg.ctaLabel}
                      {pkg.isCustomQuote && <ArrowRight className="h-4 w-4" />}
                    </Link>

                    {pkg.pdfQuoteLink && (
                      <Link
                        to={pkg.pdfQuoteLink}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#050816]/80 px-4 py-2.5 text-xs font-medium text-[#AAB4C8] transition hover:border-[#00D9FF]/50 hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5 text-[#00D9FF]" />
                        Download Quotation PDF
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Conditions */}
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-panel rounded-3xl border border-[#087BFF]/25 p-7 sm:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087BFF]/15 text-[#00D9FF]">
                  <AlertCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Pricing Conditions</h2>
                  <p className="text-xs text-[#AAB4C8] sm:text-sm">
                    Clear scope terms so you know exactly what is included.
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {pricingConditions.map((condition) => (
                  <li
                    key={condition}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#050816]/80 px-4 py-3 text-sm text-[#AAB4C8]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9FF]" />
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
