import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  FileText,
  Sparkles,
} from 'lucide-react'
import Seo from '../components/common/Seo'
import LiveQuotationStats from '../components/common/LiveQuotationStats'
import { Reveal, SectionHeading } from '../components/common/MotionPrimitives'
import { pricingConditions, pricingPackages } from '../data/pricing'
import { servicesData } from '../data/services'
import { generateQuotationPdf, resolveQuotationDetails } from '../utils/generateQuotationPdf'
import {
  getAddonsForSelection,
  isAddonSelected,
  pruneIncludedAddonsFromNotes,
  toggleAddonInNotes,
} from '../utils/extraFeatureEstimator'
import { trackQuotationEvent } from '../utils/quotationStats'
import { getVisitorName, saveVisitorName } from '../utils/visitorProfile'

function buildInitialQuotationState(searchParams) {
  const paramMode = searchParams.get('mode') || ''
  const paramPackage = searchParams.get('package') || ''
  const paramService = searchParams.get('service') || ''
  const paramNotes = searchParams.get('notes') || ''

  const savedName = getVisitorName()

  if (paramMode === 'all' || paramPackage === 'all') {
    return {
      clientName: savedName,
      businessName: '',
      phone: '',
      email: '',
      selectionType: 'all',
      selectedId: 'all',
      notes: paramNotes,
    }
  }

  const matchedPackage = pricingPackages.find((p) => p.id === paramPackage)
  if (matchedPackage) {
    return {
      clientName: savedName,
      businessName: '',
      phone: '',
      email: '',
      selectionType: 'package',
      selectedId: matchedPackage.id,
      notes: paramNotes,
    }
  }

  const matchedService = servicesData.find(
    (s) => s.id === paramService || s.title.toLowerCase() === paramService.toLowerCase(),
  )
  if (matchedService) {
    return {
      clientName: savedName,
      businessName: '',
      phone: '',
      email: '',
      selectionType: 'service',
      selectedId: matchedService.id,
      notes: paramNotes,
    }
  }

  return {
    clientName: savedName,
    businessName: '',
    phone: '',
    email: '',
    selectionType: 'package',
    selectedId: pricingPackages[0].id,
    notes: paramNotes,
  }
}

export default function QuotationPage() {
  const [searchParams] = useSearchParams()
  const [formData, setFormData] = useState(() => buildInitialQuotationState(searchParams))
  const [errors, setErrors] = useState({})
  const [downloadState, setDownloadState] = useState({
    status: 'idle', // 'idle' | 'generating' | 'downloaded' | 'error'
    message: '',
  })
  const viewTrackedRef = useRef(false)

  useEffect(() => {
    if (viewTrackedRef.current) return
    viewTrackedRef.current = true
    trackQuotationEvent('view')
  }, [])

  const previewDetails = resolveQuotationDetails(
    formData.selectionType,
    formData.selectedId,
    formData.notes,
  )

  const availableAddons = getAddonsForSelection(formData.selectionType, formData.selectedId)
  const activePackageLabel =
    formData.selectionType === 'all'
      ? 'All Packages'
      : formData.selectionType === 'package'
        ? pricingPackages.find((p) => p.id === formData.selectedId)?.name || 'Selected Package'
        : servicesData.find((s) => s.id === formData.selectedId)?.title || 'Selected Service'

  const handleToggleAddon = (label) => {
    setFormData((prev) => ({
      ...prev,
      notes: toggleAddonInNotes(prev.notes, label),
    }))
  }

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => {
      if (name === 'selectedId') {
        return {
          ...prev,
          selectedId: value,
          notes: pruneIncludedAddonsFromNotes(prev.notes, prev.selectionType, value),
        }
      }
      return { ...prev, [name]: value }
    })
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleModeSwitch = (mode) => {
    const nextId =
      mode === 'all'
        ? 'all'
        : mode === 'package'
          ? pricingPackages[0].id
          : servicesData[0].id
    setFormData((prev) => ({
      ...prev,
      selectionType: mode,
      selectedId: nextId,
      notes: pruneIncludedAddonsFromNotes(prev.notes, mode, nextId),
    }))
  }

  const handleGeneratePdf = async (e) => {
    e.preventDefault()
    const nextErrors = {}

    if (!formData.clientName.trim() || formData.clientName.trim().length < 2) {
      nextErrors.clientName = 'Please enter your name (at least 2 characters).'
    }
    if (!formData.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or brand name.'
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setDownloadState({
        status: 'error',
        message: 'Please fill in the highlighted required details to generate your PDF.',
      })
      return
    }

    setDownloadState({ status: 'generating', message: '' })
    saveVisitorName(formData.clientName)

    try {
      const { fileName } = await generateQuotationPdf(formData)
      trackQuotationEvent('download')
      setDownloadState({
        status: 'downloaded',
        message: `Quotation PDF (${fileName}) generated and downloaded to your device.`,
      })
    } catch (err) {
      setDownloadState({
        status: 'error',
        message: `Could not generate PDF (${err.message || 'unknown error'}). Please try again.`,
      })
    }
  }

  const inputClass = (field) =>
    `mt-2 w-full rounded-xl border bg-[#050816]/90 px-4 py-3 text-sm text-white placeholder-[#AAB4C8]/50 transition focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-400/70 focus:border-red-400 focus:ring-red-400/30'
        : 'border-white/15 focus:border-[#00D9FF] focus:ring-[#00D9FF]/25'
    }`

  return (
    <>
      <Seo
        title="Instant Quotation PDF"
        path="/quotation"
        description="Generate and instantly download an official Patel Tech Verse PDF quotation with requirement-wise price distribution for Basic, Standard, Premium, and Custom packages."
      />

      <section className="relative pt-14 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Instant Quotation PDF"
            title="Download Your Official"
            highlight="Quotation Instantly"
            description="Select a package or service to view the requirement-wise price distribution and download an official PATEL TECH VERSE PDF quotation directly."
          />

          <div className="mt-6 flex justify-center text-center">
            <LiveQuotationStats showStorageHint />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Quotation Builder Form */}
            <div className="lg:col-span-6">
              <Reveal>
                <form
                  onSubmit={handleGeneratePdf}
                  noValidate
                  className="glass-panel rounded-3xl p-7 sm:p-10"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#087BFF]/15 text-[#00D9FF]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">Quotation Details</h2>
                      <p className="text-xs text-[#AAB4C8]">
                        Generated locally in your browser as an instant PDF download.
                      </p>
                    </div>
                  </div>

                  {/* Mode Switch */}
                  <div className="mt-7">
                    <span className="block text-sm font-medium text-white">Quotation Type</span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      <button
                        type="button"
                        onClick={() => handleModeSwitch('package')}
                        className={`rounded-xl px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                          formData.selectionType === 'package'
                            ? 'glow-btn-primary text-white'
                            : 'border border-white/15 bg-[#050816]/85 text-[#AAB4C8] hover:border-[#00D9FF]/50 hover:text-white'
                        }`}
                      >
                        Single Package
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModeSwitch('all')}
                        className={`rounded-xl px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                          formData.selectionType === 'all'
                            ? 'glow-btn-primary text-white'
                            : 'border border-white/15 bg-[#050816]/85 text-[#AAB4C8] hover:border-[#00D9FF]/50 hover:text-white'
                        }`}
                      >
                        All Quotations + Prices
                      </button>
                      <button
                        type="button"
                        onClick={() => handleModeSwitch('service')}
                        className={`rounded-xl px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                          formData.selectionType === 'service'
                            ? 'glow-btn-primary text-white'
                            : 'border border-white/15 bg-[#050816]/85 text-[#AAB4C8] hover:border-[#00D9FF]/50 hover:text-white'
                        }`}
                      >
                        Specific Service
                      </button>
                    </div>
                  </div>

                  {/* Package or Service Selector */}
                  {formData.selectionType === 'all' ? (
                    <div className="mt-5 rounded-2xl border border-[#00D9FF]/30 bg-[#087BFF]/10 px-4 py-3.5 text-xs leading-relaxed text-[#E2E8F0]">
                      <strong className="text-[#00D9FF]">All Packages Selected:</strong> Your PDF
                      will include <strong>Basic (₹30,000)</strong>,{' '}
                      <strong>Standard (₹40,000)</strong>, <strong>Premium (₹50,000)</strong>, and{' '}
                      <strong>Custom (₹1,00,000 – ₹1,50,000+)</strong> with every requirement-wise
                      price distribution table.
                    </div>
                  ) : (
                    <div className="mt-5">
                      <label htmlFor="selectedId" className="block text-sm font-medium text-white">
                        {formData.selectionType === 'package' ? 'Select Package' : 'Select Service'}{' '}
                        <span className="text-[#00D9FF]">*</span>
                      </label>
                      <select
                        id="selectedId"
                        name="selectedId"
                        value={formData.selectedId}
                        onChange={handleFieldChange}
                        className={inputClass('selectedId')}
                      >
                        {formData.selectionType === 'package'
                          ? pricingPackages.map((pkg) => (
                              <option key={pkg.id} value={pkg.id} className="bg-[#0B1225]">
                                {pkg.packageCode} – {pkg.name} ({pkg.price})
                              </option>
                            ))
                          : servicesData.map((srv) => (
                              <option key={srv.id} value={srv.id} className="bg-[#0B1225]">
                                {srv.title} — {srv.pricingSummary}
                              </option>
                            ))}
                      </select>
                    </div>
                  )}

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="clientName" className="block text-sm font-medium text-white">
                        Your Name <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="clientName"
                        name="clientName"
                        type="text"
                        value={formData.clientName}
                        onChange={handleFieldChange}
                        placeholder="Full name for quotation"
                        aria-invalid={Boolean(errors.clientName)}
                        className={inputClass('clientName')}
                      />
                      {errors.clientName && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.clientName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-sm font-medium text-white"
                      >
                        Business / Brand Name <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        value={formData.businessName}
                        onChange={handleFieldChange}
                        placeholder="Company or store name"
                        aria-invalid={Boolean(errors.businessName)}
                        className={inputClass('businessName')}
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white">
                        Phone Number{' '}
                        <span className="text-xs font-normal text-[#AAB4C8]">(Optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleFieldChange}
                        placeholder="+91 98765 43210"
                        className={inputClass('phone')}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white">
                        Email{' '}
                        <span className="text-xs font-normal text-[#AAB4C8]">
                          (Optional, PDF header only)
                        </span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleFieldChange}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={inputClass('email')}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="notes" className="block text-sm font-medium text-white">
                      Additional Notes / Extra Functions{' '}
                      <span className="text-xs font-normal text-[#AAB4C8]">
                        (Optional — estimated real-life INR ranges apply; final quote depends on scope)
                      </span>
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleFieldChange}
                      placeholder="e.g. AI Chatbot Integration, Booking System, Multi-Language Support..."
                      className={inputClass('notes')}
                    />
                    <div className="mt-2.5">
                      <p className="text-[11px] font-medium text-[#AAB4C8]">
                        Recommended add-ons for <span className="text-[#00D9FF]">{activePackageLabel}</span> (click to toggle):
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {availableAddons.map((addon) => {
                          const active = isAddonSelected(formData.notes, addon.label)
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleToggleAddon(addon.label)}
                              className={`rounded-full border px-2.5 py-1 text-[11px] transition ${
                                active
                                  ? 'border-[#00D9FF] bg-[#087BFF]/25 font-semibold text-white'
                                  : 'border-white/15 bg-[#050816] text-[#AAB4C8] hover:border-[#00D9FF]/60 hover:text-white'
                              }`}
                            >
                              {active ? '✓ ' : '+ '}
                              {addon.label} ({addon.rangeText})
                            </button>
                          )
                        })}
                      </div>
                      <p className="mt-1.5 text-[11px] text-[#AAB4C8]/80">
                        Ranges reflect real-life market estimates (not fixed) — final pricing depends
                        on complexity &amp; third-party/API charges.
                      </p>
                    </div>
                  </div>

                  {downloadState.status === 'error' && (
                    <div
                      role="alert"
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
                    >
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                      <span>{downloadState.message}</span>
                    </div>
                  )}

                  {downloadState.status === 'downloaded' && (
                    <div
                      role="status"
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>{downloadState.message}</span>
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      disabled={downloadState.status === 'generating'}
                      className="glow-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-65 sm:w-auto"
                    >
                      <Download className="h-4 w-4" />
                      {downloadState.status === 'generating'
                        ? 'Generating PDF...'
                        : formData.selectionType === 'all'
                          ? 'Download All Quotations PDF'
                          : 'Download Instant Quotation PDF'}
                    </button>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#AAB4C8] transition hover:text-[#00D9FF]"
                    >
                      Need a custom discussion?
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </form>
              </Reveal>
            </div>

            {/* Live PDF Summary & Price Distribution Preview */}
            <div className="lg:col-span-6">
              <Reveal delay={0.08}>
                <div className="glass-panel rounded-3xl border border-[#00D9FF]/30 p-7 sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#00D9FF] uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      PDF Quotation &amp; Price Distribution
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#050816] px-2.5 py-0.5 text-[11px] text-[#AAB4C8]">
                      A4 PDF
                    </span>
                  </div>

                  <div className="mt-5 rounded-2xl border border-[#087BFF]/30 bg-[#050816]/90 p-5">
                    <p className="font-mono text-xs font-semibold text-[#00D9FF] uppercase">
                      {previewDetails.categoryLabel}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-white">{previewDetails.title}</h3>
                      <span className="font-['Space_Grotesk'] text-xl font-bold text-[#00D9FF]">
                        {previewDetails.grandTotalDisplay || previewDetails.priceDisplay}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#AAB4C8]">
                      {previewDetails.summary}
                    </p>
                  </div>

                  {/* Live AI Extra Functions Calculator Preview */}
                  {(previewDetails.extraEstimate?.addOns?.length > 0 ||
                    previewDetails.extraEstimate?.includedItems?.length > 0) && (
                    <div className="mt-5">
                      <p className="text-xs font-semibold tracking-wider text-[#00D9FF] uppercase">
                        Extra Functions (Real-Life Est. Range — Not Fixed)
                      </p>
                      <div className="mt-2.5 overflow-hidden rounded-2xl border border-[#00D9FF]/30 bg-[#050816]/90">
                        <div className="divide-y divide-white/10">
                          {previewDetails.extraEstimate.addOns.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                            >
                              <span className="text-[#E2E8F0]">{item.label}</span>
                              <span className="shrink-0 font-semibold text-[#00D9FF]">
                                + {item.amount}
                              </span>
                            </div>
                          ))}
                          {previewDetails.extraEstimate.includedItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                            >
                              <span className="text-[#AAB4C8]">{item.label}</span>
                              <span className="shrink-0 font-medium text-emerald-400">
                                {item.amount}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-4 border-t border-[#00D9FF]/35 bg-[#0B1225] px-4 py-3 text-xs font-bold">
                          <span className="text-white">Updated Total Estimate</span>
                          <span className="text-[#00D9FF]">
                            {previewDetails.grandTotalDisplay}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {previewDetails.isAllPackages ? (
                    <div className="mt-5 max-h-[540px] space-y-4 overflow-y-auto pr-1">
                      {previewDetails.packages.map((pkg) => (
                        <div
                          key={pkg.categoryLabel}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-[#050816]/90"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0B1225] px-4 py-3">
                            <div>
                              <p className="font-mono text-[10px] font-semibold text-[#00D9FF] uppercase">
                                {pkg.categoryLabel}
                              </p>
                              <h4 className="text-sm font-bold text-white">{pkg.title}</h4>
                            </div>
                            <span className="font-['Space_Grotesk'] text-sm font-bold text-[#00D9FF]">
                              {pkg.priceDisplay}
                            </span>
                          </div>
                          <div className="divide-y divide-white/10">
                            {pkg.breakdown.map((row) => (
                              <div
                                key={row.item}
                                className="flex items-center justify-between gap-3 px-4 py-2 text-[11px]"
                              >
                                <span className="text-[#AAB4C8]">{row.item}</span>
                                <span className="shrink-0 font-semibold text-white">
                                  {row.amount}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      {/* Price Distribution Breakdown Table */}
                      <div className="mt-5">
                        <p className="text-xs font-semibold tracking-wider text-white uppercase">
                          Requirement-Wise Price Distribution
                        </p>
                        <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#050816]/85">
                          <div className="divide-y divide-white/10">
                            {previewDetails.breakdown.map((row) => (
                              <div
                                key={row.item}
                                className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                              >
                                <span className="text-[#AAB4C8]">{row.item}</span>
                                <span className="shrink-0 font-semibold text-[#00D9FF]">
                                  {row.amount}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between gap-4 border-t border-[#00D9FF]/30 bg-[#0B1225] px-4 py-3 text-xs font-bold">
                            <span className="text-white">Total Package / Estimate</span>
                            <span className="text-[#00D9FF]">{previewDetails.priceDisplay}</span>
                          </div>
                        </div>
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="mt-5">
                        <p className="text-xs font-semibold tracking-wider text-white uppercase">
                          Included Deliverables ({previewDetails.features.length} items)
                        </p>
                        <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                          {previewDetails.features.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-[#AAB4C8]">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {previewDetails.note && (
                        <p className="mt-4 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
                          {previewDetails.note}
                        </p>
                      )}
                    </>
                  )}

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold text-white">
                      Pricing Conditions Included:
                    </p>
                    <ul className="mt-2 space-y-1">
                      {pricingConditions.map((cond) => (
                        <li key={cond} className="text-[11px] leading-relaxed text-[#AAB4C8]">
                          &bull; {cond}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
