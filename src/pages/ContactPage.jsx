import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import Seo from '../components/common/Seo'
import { Reveal, SectionHeading } from '../components/common/MotionPrimitives'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from '../components/common/SocialIcons'
import { siteConfig } from '../config/siteConfig'
import { getVisitorName, saveVisitorName } from '../utils/visitorProfile'

const serviceOptions = [
  'Website Development',
  'E-Commerce Development',
  'Custom Web Applications',
  'UI/UX Design',
  '3D Interactive Websites',
  'Website Maintenance',
]

const budgetOptions = [
  '₹30,000',
  '₹40,000',
  '₹50,000',
  '₹1,00,000+',
  'Custom / Not Sure Yet',
]

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  businessName: '',
  service: '',
  budget: '',
  description: '',
}

function validateForm(values) {
  const errors = {}

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  const cleanedPhone = values.phone.replace(/[\s\-()]/g, '')
  if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).'
  }

  if (!values.businessName.trim()) {
    errors.businessName = 'Please enter your business or project name.'
  }

  if (!values.service) {
    errors.service = 'Please select the service you need.'
  }

  if (!values.budget) {
    errors.budget = 'Please select an estimated budget range.'
  }

  return errors
}

function buildInitialForm(searchParams) {
  const paramService = searchParams.get('service') || ''
  const paramBudget = searchParams.get('budget') || ''
  const paramPackage = searchParams.get('package') || ''

  return {
    ...initialFormState,
    name: getVisitorName(),
    service: serviceOptions.includes(paramService) ? paramService : '',
    budget: budgetOptions.includes(paramBudget) ? paramBudget : '',
    description: paramPackage
      ? `Interested in ${paramPackage}. Please share next steps for discussion.`
      : '',
  }
}

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const [formData, setFormData] = useState(() => buildInitialForm(searchParams))
  const [errors, setErrors] = useState({})
  const [submitState, setSubmitState] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateForm(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitState({
        status: 'error',
        message: 'Please review the highlighted fields before submitting.',
      })
      return
    }

    const endpoint = siteConfig.contactFormEndpoint.trim()
    const web3Key = siteConfig.web3FormsAccessKey.trim()

    if (!endpoint && !web3Key) {
      setSubmitState({
        status: 'error',
        message:
          'Form submission failed: no backend endpoint (VITE_CONTACT_FORM_ENDPOINT) or Web3Forms key (VITE_WEB3FORMS_ACCESS_KEY) is configured yet. Please connect a live form service before production, or reach out via WhatsApp or Email.',
      })
      return
    }

    setSubmitState({ status: 'submitting', message: '' })
    saveVisitorName(formData.name)

    try {
      const targetUrl = endpoint || 'https://api.web3forms.com/submit'
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        businessName: formData.businessName.trim(),
        service: formData.service,
        budget: formData.budget,
        description: formData.description.trim() || 'Not provided',
        source: 'PATEL TECH VERSE Website',
        ...(web3Key && !endpoint
          ? {
              access_key: web3Key,
              subject: `New Inquiry: ${formData.service} (${formData.businessName.trim()})`,
              from_name: 'PATEL TECH VERSE Website',
              replyto: formData.email.trim(),
              message: `Business: ${formData.businessName.trim()}\nPhone: ${formData.phone.trim()}\nService: ${formData.service}\nBudget: ${formData.budget}\nDescription: ${formData.description.trim() || 'Not provided'}`,
            }
          : {}),
      }

      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json().catch(() => null)
      if (!response.ok || (web3Key && !endpoint && result && result.success === false)) {
        throw new Error(result?.message || `Server responded with status ${response.status}`)
      }

      setSubmitState({
        status: 'success',
        message:
          'Your project inquiry has been submitted successfully. We will review your details and get back to you soon.',
      })
      setFormData(initialFormState)
      setErrors({})
    } catch (err) {
      setSubmitState({
        status: 'error',
        message: `Submission failed (${err.message || 'network error'}). Please try again or contact us directly via WhatsApp or Email.`,
      })
    }
  }

  const inputClass = (fieldName) =>
    `mt-2 w-full rounded-xl border bg-[#050816]/90 px-4 py-3 text-sm text-white placeholder-[#AAB4C8]/50 transition focus:outline-none focus:ring-2 ${
      errors[fieldName]
        ? 'border-red-400/70 focus:border-red-400 focus:ring-red-400/30'
        : 'border-white/15 focus:border-[#00D9FF] focus:ring-[#00D9FF]/25'
    }`

  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description="Start your project with Patel Tech Verse. Share your requirements, budget, and timeline for website development, e-commerce, or custom web solutions."
      />

      <section className="relative pt-14 pb-12 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact Us"
            title="Let's Discuss Your"
            highlight="Next Project"
            description="Tell us about your business, required service, and project goals to get started."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Direct Contact Channels (Placeholders until provided) */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="glass-panel rounded-3xl p-7 sm:p-8">
                  <h2 className="text-xl font-bold text-white">Direct Contact Channels</h2>
                  <p className="mt-2 text-sm text-[#AAB4C8]">
                    Prefer reaching out directly? Connect with {siteConfig.brandName} through any
                    of the channels below.
                  </p>

                  <div className="mt-6 space-y-4">
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#050816]/85 p-4 transition hover:border-[#00D9FF]/50"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                        <WhatsAppIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">WhatsApp Chat</p>
                        <p className="text-xs text-[#00D9FF]">{siteConfig.contact.phone}</p>
                        <p className="mt-0.5 text-[11px] text-[#AAB4C8]">
                          Click to chat directly on WhatsApp
                        </p>
                      </div>
                    </a>

                    <a
                      href={siteConfig.contact.emailHref}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#050816]/85 p-4 transition hover:border-[#00D9FF]/50"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#C4B5FD]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Email Contact</p>
                        <p className="text-xs text-[#00D9FF]">{siteConfig.contact.email}</p>
                        <p className="mt-0.5 text-[11px] text-[#AAB4C8]">
                          Click to open your email app
                        </p>
                      </div>
                    </a>

                    <a
                      href={siteConfig.contact.phoneHref}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#050816]/85 p-4 transition hover:border-[#00D9FF]/50"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00D9FF]/15 text-[#00D9FF]">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Call Mobile Number</p>
                        <p className="text-xs text-[#00D9FF]">{siteConfig.contact.phone}</p>
                        <p className="mt-0.5 text-[11px] text-[#AAB4C8]">
                          Tap to open dialpad and call
                        </p>
                      </div>
                    </a>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-6">
                    <p className="text-xs font-semibold tracking-wider text-[#AAB4C8] uppercase">
                      Social Profiles (Placeholder Links)
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={siteConfig.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#050816]/90 px-4 py-2.5 text-sm font-medium text-[#AAB4C8] transition hover:border-[#00D9FF]/60 hover:text-white"
                      >
                        <InstagramIcon className="h-4 w-4 text-[#00D9FF]" />
                        Instagram
                      </a>
                      <a
                        href={siteConfig.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#050816]/90 px-4 py-2.5 text-sm font-medium text-[#AAB4C8] transition hover:border-[#00D9FF]/60 hover:text-white"
                      >
                        <LinkedInIcon className="h-4 w-4 text-[#087BFF]" />
                        LinkedIn
                      </a>
                    </div>
                  </div>

                  {siteConfig.contact.socialIsPlaceholder && (
                    <p className="mt-5 rounded-xl border border-[#087BFF]/25 bg-[#087BFF]/10 px-3.5 py-2.5 text-xs text-[#AAB4C8]">
                      Instagram and LinkedIn URLs are still placeholders in{' '}
                      <code className="text-[#00D9FF]">src/config/siteConfig.js</code>. Update them
                      when ready.
                    </p>
                  )}

                  <div className="mt-6 rounded-2xl border border-[#00D9FF]/30 bg-[#050816]/85 p-5">
                    <p className="text-sm font-semibold text-white">
                      Need an Instant Quotation PDF?
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#AAB4C8]">
                      Generate and download an official PATEL TECH VERSE package quotation PDF
                      immediately—no email delivery needed.
                    </p>
                    <Link
                      to="/quotation"
                      className="glow-btn-secondary mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      <Download className="h-4 w-4 text-[#00D9FF]" />
                      Download Quotation PDF
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Project Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="glass-panel rounded-3xl p-7 sm:p-10"
                >
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Project Inquiry Form
                  </h2>
                  <p className="mt-1.5 text-sm text-[#AAB4C8]">
                    All fields are validated before submission.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white">
                        Name <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        className={inputClass('name')}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white">
                        Email Address <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        className={inputClass('email')}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white">
                        Phone Number <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        className={inputClass('phone')}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-sm font-medium text-white"
                      >
                        Business Name <span className="text-[#00D9FF]">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder="Your company or brand"
                        autoComplete="organization"
                        aria-invalid={Boolean(errors.businessName)}
                        className={inputClass('businessName')}
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-white">
                        Required Service <span className="text-[#00D9FF]">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        className={inputClass('service')}
                      >
                        <option value="" className="bg-[#0B1225]">
                          Select a service
                        </option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option} className="bg-[#0B1225]">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.service}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-white">
                        Estimated Budget <span className="text-[#00D9FF]">*</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.budget)}
                        className={inputClass('budget')}
                      >
                        <option value="" className="bg-[#0B1225]">
                          Select budget range
                        </option>
                        {budgetOptions.map((option) => (
                          <option key={option} value={option} className="bg-[#0B1225]">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.budget}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="description" className="block text-sm font-medium text-white">
                      Project Description{' '}
                      <span className="text-xs font-normal text-[#AAB4C8]">(Optional)</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Share your goals, key features, timeline, or any reference links (optional)..."
                      className={inputClass('description')}
                    />
                  </div>

                  {/* Honest Submission Status Feedback */}
                  {submitState.status === 'error' && (
                    <div
                      role="alert"
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
                    >
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                      <span>{submitState.message}</span>
                    </div>
                  )}

                  {submitState.status === 'success' && (
                    <div
                      role="status"
                      className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>{submitState.message}</span>
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={submitState.status === 'submitting'}
                      className="glow-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                    >
                      {submitState.status === 'submitting' ? (
                        'Sending Inquiry...'
                      ) : (
                        <>
                          Submit Project Inquiry
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const validationErrors = validateForm(formData)
                        if (Object.keys(validationErrors).length > 0) {
                          setErrors(validationErrors)
                          setSubmitState({
                            status: 'error',
                            message: 'Please fill in the highlighted fields before sending via WhatsApp.',
                          })
                          return
                        }
                        const msg = [
                          `Hello PATEL TECH VERSE,`,
                          `Name: ${formData.name.trim()}`,
                          `Business: ${formData.businessName.trim()}`,
                          `Phone: ${formData.phone.trim()}`,
                          `Email: ${formData.email.trim()}`,
                          `Service: ${formData.service}`,
                          `Budget: ${formData.budget}`,
                          `Details: ${formData.description.trim() || 'Not provided'}`,
                        ].join('\n')
                        window.open(
                          `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`,
                          '_blank',
                          'noopener,noreferrer',
                        )
                      }}
                      className="glow-btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white sm:w-auto"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                      Send via WhatsApp
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
