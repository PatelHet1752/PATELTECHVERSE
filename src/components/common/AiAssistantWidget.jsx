import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Download,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { pricingPackages } from '../../data/pricing'
import { WhatsAppIcon } from './SocialIcons'
import { generateQuotationPdf } from '../../utils/generateQuotationPdf'
import {
  estimateExtraFeatures,
  getAddonsForSelection,
  isAddonSelected,
  pruneIncludedAddonsFromNotes,
  toggleAddonInNotes,
} from '../../utils/extraFeatureEstimator'
import { trackQuotationEvent } from '../../utils/quotationStats'
import { getBuiltInAiReply, queryCustomAi } from '../../utils/patelAiEngine'
import {
  clearVisitorName,
  extractNameFromMessage,
  getVisitorName,
  saveVisitorName,
} from '../../utils/visitorProfile'

const starterPrompts = [
  'Show All Quotations & Prices',
  'Generate PDF Quote',
  'Open Portfolio Demos',
  'WhatsApp or Call Us',
]

function buildWelcomeMessage(visitorName) {
  if (visitorName) {
    return {
      id: 'welcome',
      role: 'assistant',
      text: `Welcome, ${visitorName}! Great to have you at ${siteConfig.brandName}. I can recommend packages, generate your Quotation PDF right here, open any page, or connect you via WhatsApp, Call, or Email.`,
      actions: [
        { label: 'Generate PDF Here', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
        { label: 'View Pricing', to: '/pricing' },
      ],
    }
  }

  return {
    id: 'welcome-ask-name',
    role: 'assistant',
    text: `Welcome to ${siteConfig.brandName}! Before we start, what is your name so I can welcome you properly?`,
    askNameCard: true,
  }
}

function NameCaptureCard({ onSaveName, onSkip }) {
  const [nameInput, setNameInput] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const clean = nameInput.trim()
    if (clean.length < 2) {
      setError('Please enter your name (at least 2 characters).')
      return
    }
    onSaveName(clean)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2.5 w-full max-w-[92%] space-y-2 rounded-2xl border border-[#00D9FF]/35 bg-[#0B1225] p-3"
    >
      <p className="text-[11px] font-semibold text-[#00D9FF]">Enter Your Name</p>
      <input
        type="text"
        value={nameInput}
        onChange={(e) => {
          setNameInput(e.target.value)
          if (error) setError('')
        }}
        placeholder="e.g. Rahul Patel"
        aria-label="Enter your original name"
        className="w-full rounded-lg border border-white/15 bg-[#050816] px-2.5 py-1.5 text-xs text-white placeholder-[#AAB4C8]/50 focus:border-[#00D9FF] focus:outline-none"
      />
      {error && <p className="text-[11px] text-red-400">{error}</p>}
      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="glow-btn-primary flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
        >
          Continue
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] text-[#AAB4C8] transition hover:text-white"
        >
          Skip
        </button>
      </div>
    </form>
  )
}

function InlinePdfQuickForm({
  defaultPackageId = 'ecommerce-website',
  defaultNotes = '',
  visitorName = '',
}) {
  const [packageId, setPackageId] = useState(defaultPackageId)
  const [clientName, setClientName] = useState(() => visitorName)
  const [businessName, setBusinessName] = useState('')
  const [notes, setNotes] = useState(() => defaultNotes)
  const [status, setStatus] = useState({ state: 'idle', msg: '' })

  const selectionType = packageId === 'all' ? 'all' : 'package'
  const extraPreview = estimateExtraFeatures(notes, packageId === 'all' ? '' : packageId)
  const availableAddons = getAddonsForSelection(selectionType, packageId).slice(0, 4)

  const handlePackageChange = (nextPkgId) => {
    const nextType = nextPkgId === 'all' ? 'all' : 'package'
    setPackageId(nextPkgId)
    setNotes((prev) => pruneIncludedAddonsFromNotes(prev, nextType, nextPkgId))
  }

  const handleDownload = async (e) => {
    e.preventDefault()
    if (!clientName.trim() || !businessName.trim()) {
      setStatus({ state: 'error', msg: 'Enter your name and business name first.' })
      return
    }
    saveVisitorName(clientName)
    setStatus({ state: 'loading', msg: '' })
    try {
      const { fileName } = await generateQuotationPdf({
        clientName,
        businessName,
        phone: '',
        email: '',
        selectionType: packageId === 'all' ? 'all' : 'package',
        selectedId: packageId,
        notes: notes.trim() || 'Generated via PATEL AI Assistant',
      })
      trackQuotationEvent('download')
      setStatus({ state: 'done', msg: `Downloaded ${fileName}` })
    } catch (err) {
      setStatus({ state: 'error', msg: err.message || 'Failed to generate PDF.' })
    }
  }

  return (
    <form
      onSubmit={handleDownload}
      className="mt-2.5 w-full max-w-[92%] space-y-2 rounded-2xl border border-[#00D9FF]/35 bg-[#0B1225] p-3"
    >
      <p className="text-[11px] font-semibold text-[#00D9FF]">Instant PDF Quotation Builder</p>
      <select
        value={packageId}
        onChange={(e) => handlePackageChange(e.target.value)}
        aria-label="Select package for PDF"
        className="w-full rounded-lg border border-white/15 bg-[#050816] px-2.5 py-1.5 text-xs text-white focus:border-[#00D9FF] focus:outline-none"
      >
        <option value="all" className="bg-[#0B1225]">
          All Packages + Full Price Distribution
        </option>
        {pricingPackages.map((p) => (
          <option key={p.id} value={p.id} className="bg-[#0B1225]">
            {p.packageCode} – {p.name} ({p.price})
          </option>
        ))}
      </select>
      <input
        type="text"
        value={clientName}
        onChange={(e) => setClientName(e.target.value)}
        placeholder="Your Name *"
        aria-label="Your Name"
        className="w-full rounded-lg border border-white/15 bg-[#050816] px-2.5 py-1.5 text-xs text-white placeholder-[#AAB4C8]/50 focus:border-[#00D9FF] focus:outline-none"
      />
      <input
        type="text"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        placeholder="Business / Brand Name *"
        aria-label="Business Name"
        className="w-full rounded-lg border border-white/15 bg-[#050816] px-2.5 py-1.5 text-xs text-white placeholder-[#AAB4C8]/50 focus:border-[#00D9FF] focus:outline-none"
      />
      <input
        type="text"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Extra functions (e.g. AI Chatbot, Booking)"
        aria-label="Extra Functions"
        className="w-full rounded-lg border border-white/15 bg-[#050816] px-2.5 py-1.5 text-xs text-white placeholder-[#AAB4C8]/50 focus:border-[#00D9FF] focus:outline-none"
      />
      <div className="flex flex-wrap gap-1">
        {availableAddons.map((addon) => {
          const active = isAddonSelected(notes, addon.label)
          return (
            <button
              key={addon.id}
              type="button"
              onClick={() => setNotes((prev) => toggleAddonInNotes(prev, addon.label))}
              className={`rounded-full border px-2 py-0.5 text-[10px] transition ${
                active
                  ? 'border-[#00D9FF] bg-[#087BFF]/25 font-semibold text-white'
                  : 'border-white/15 bg-[#050816] text-[#AAB4C8] hover:border-[#00D9FF]/60 hover:text-white'
              }`}
            >
              {active ? '✓ ' : '+ '}
              {addon.label.split(' (')[0]} ({addon.rangeText})
            </button>
          )
        })}
      </div>
      {extraPreview.extraMin > 0 && (
        <p className="text-[11px] font-medium text-[#00D9FF]">
          + {extraPreview.extraRangeText} est. range for {extraPreview.addOns.length} extra
          function(s) (not fixed)
        </p>
      )}
      {status.state === 'error' && <p className="text-[11px] text-red-400">{status.msg}</p>}
      {status.state === 'done' && (
        <p className="flex items-center gap-1 text-[11px] text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          {status.msg}
        </p>
      )}
      <button
        type="submit"
        disabled={status.state === 'loading'}
        className="glow-btn-primary inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white"
      >
        <Download className="h-3.5 w-3.5" />
        {status.state === 'loading' ? 'Generating...' : 'Download Quote PDF'}
      </button>
    </form>
  )
}

export default function AiAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [visitorName, setVisitorName] = useState(() => getVisitorName())
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => [buildWelcomeMessage(getVisitorName())])
  const [isThinking, setIsThinking] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()
  const endRef = useRef(null)
  const inputRef = useRef(null)
  const hasCustomAi = Boolean(siteConfig.ai.endpoint.trim())

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      const next = !prev
      if (next) {
        const latestName = getVisitorName()
        if (latestName && latestName !== visitorName) {
          setVisitorName(latestName)
          setMessages([buildWelcomeMessage(latestName)])
        }
      }
      return next
    })
  }

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' })
      inputRef.current?.focus()
    }
  }, [isOpen, messages])

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const handleSaveVisitorName = (rawName) => {
    const saved = saveVisitorName(rawName)
    if (!saved) return
    setVisitorName(saved)
    setMessages([buildWelcomeMessage(saved)])
  }

  const handleSkipName = () => {
    setMessages([
      {
        id: 'welcome-guest',
        role: 'assistant',
        text: `Welcome to ${siteConfig.brandName}! Ask me about our Basic, Standard, Premium, or Custom packages, generate your Quotation PDF right here, or reach out via WhatsApp, Call, or Email.`,
        actions: [
          { label: 'Generate PDF Here', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
          { label: 'View Pricing', to: '/pricing' },
        ],
      },
    ])
  }

  const handleChangeName = () => {
    clearVisitorName()
    setVisitorName('')
    setMessages([buildWelcomeMessage('')])
  }

  const openInlinePdfBuilder = (defaultPackageId = 'ecommerce-website', defaultNotes = '') => {
    setMessages((prev) => [
      ...prev,
      {
        id: `pdf-${Date.now()}`,
        role: 'assistant',
        text: `${visitorName ? `${visitorName}, f` : 'F'}ill in your details below to download your Quotation PDF instantly:`,
        openPdfBuilder: true,
        defaultPackageId,
        defaultNotes,
      },
    ])
  }

  const sendMessage = async (rawText) => {
    const text = rawText.trim()
    if (!text || isThinking) return

    // Detect if visitor introduces themselves naturally in chat
    const introducedName = extractNameFromMessage(text)
    let activeName = visitorName
    if (introducedName) {
      activeName = saveVisitorName(introducedName)
      setVisitorName(activeName)
    }

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    }

    const updatedHistory = [...messages, userMsg]
    setMessages(updatedHistory)
    setInput('')
    setErrorMsg('')
    setIsThinking(true)

    try {
      let reply
      if (introducedName && !hasCustomAi) {
        reply = {
          text: `Welcome, ${activeName}! Nice to meet you at ${siteConfig.brandName}. How can I assist you today—would you like to compare our packages or download an instant Quotation PDF?`,
          actions: [
            { label: 'Generate PDF Here', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
            { label: 'View Pricing', to: '/pricing' },
          ],
        }
      } else if (hasCustomAi) {
        reply = await queryCustomAi(
          siteConfig.ai.endpoint.trim(),
          updatedHistory.filter((m) => !m.id.startsWith('welcome')),
          siteConfig.ai.model.trim(),
          activeName,
        )
      } else {
        await new Promise((resolve) => setTimeout(resolve, 220))
        reply = getBuiltInAiReply(text, activeName)
      }

      if (reply.navigateTo) {
        navigate(reply.navigateTo)
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          actions: reply.actions || [],
          openPdfBuilder: Boolean(reply.openPdfBuilder),
          defaultPackageId: reply.defaultPackageId || 'ecommerce-website',
          defaultNotes: reply.defaultNotes || '',
        },
      ])
    } catch (err) {
      setErrorMsg(err.message || 'Could not reach your custom AI endpoint.')
    } finally {
      setIsThinking(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleReset = () => {
    setMessages([buildWelcomeMessage(visitorName)])
    setErrorMsg('')
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="PATEL AI Assistant"
            className="glass-panel mb-3 flex h-[min(78vh,560px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#00D9FF]/40 bg-[#050816]/96 shadow-[0_20px_60px_rgba(0,0,0,0.75)] sm:w-[405px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1225]/90 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#087BFF] to-[#8B5CF6] text-white shadow-[0_0_18px_rgba(8,123,255,0.45)]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-white">{siteConfig.ai.assistantName}</h2>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-2 py-0.5 text-[10px] font-semibold text-[#00D9FF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                      {hasCustomAi ? 'Connected' : 'Concierge'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#AAB4C8]">
                    {visitorName
                      ? `Assisting ${visitorName}`
                      : hasCustomAi
                        ? 'Custom AI Backend'
                        : 'Patel Tech Verse Project Desk'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {visitorName && (
                  <button
                    type="button"
                    onClick={handleChangeName}
                    title="Change your name"
                    aria-label="Change your name"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#AAB4C8] transition hover:bg-white/10 hover:text-white"
                  >
                    <UserCheck className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  title="Clear chat"
                  aria-label="Clear chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#AAB4C8] transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#AAB4C8] transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line sm:text-[13px] ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#087BFF] to-[#00D9FF]/90 font-medium text-white'
                        : 'border border-white/10 bg-[#0B1225] text-[#E2E8F0]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.askNameCard && (
                    <NameCaptureCard onSaveName={handleSaveVisitorName} onSkip={handleSkipName} />
                  )}

                  {msg.openPdfBuilder && (
                    <InlinePdfQuickForm
                      defaultPackageId={msg.defaultPackageId}
                      defaultNotes={msg.defaultNotes}
                      visitorName={visitorName}
                    />
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((action) =>
                        action.triggerPdf ? (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() =>
                              openInlinePdfBuilder(action.defaultPackageId, action.defaultNotes)
                            }
                            className="inline-flex items-center gap-1 rounded-full border border-[#00D9FF]/45 bg-[#087BFF]/15 px-3 py-1 text-[11px] font-semibold text-[#00D9FF] transition hover:bg-[#087BFF]/30 hover:text-white"
                          >
                            <Download className="h-3 w-3" />
                            {action.label}
                          </button>
                        ) : action.external ? (
                          <a
                            key={action.label}
                            href={action.to}
                            target={action.to.startsWith('http') ? '_blank' : undefined}
                            rel={action.to.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#00D9FF]/35 bg-[#0B1225] px-3 py-1 text-[11px] font-semibold text-[#00D9FF] transition hover:bg-[#087BFF]/20 hover:text-white"
                          >
                            {action.to.includes('wa.me') && (
                              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                            )}
                            {action.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            key={action.label}
                            to={action.to}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#00D9FF]/35 bg-[#0B1225] px-3 py-1 text-[11px] font-semibold text-[#00D9FF] transition hover:bg-[#087BFF]/20 hover:text-white"
                          >
                            {action.to.includes('wa.me') && (
                              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                            )}
                            {action.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isThinking && (
                <div className="flex items-start">
                  <div className="rounded-2xl border border-white/10 bg-[#0B1225] px-3.5 py-2.5 text-xs text-[#00D9FF]">
                    Thinking...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {messages.length === 1 && !messages[0].askNameCard && (
                <div className="pt-2">
                  <p className="mb-2 text-[11px] font-medium text-[#AAB4C8]">Quick tasks:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="rounded-full border border-white/15 bg-[#0B1225]/90 px-3 py-1.5 text-[11px] text-[#AAB4C8] transition hover:border-[#00D9FF]/50 hover:text-white"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#0B1225]/90 p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  visitorName
                    ? `Ask anything, ${visitorName}...`
                    : "Ask anything or type 'my name is ...'"
                }
                aria-label="Ask PATEL AI a question"
                className="flex-1 rounded-xl border border-white/15 bg-[#050816] px-3.5 py-2.5 text-xs text-white placeholder-[#AAB4C8]/50 focus:border-[#00D9FF] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                aria-label="Send message"
                className="glow-btn-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close PATEL AI Assistant' : 'Open PATEL AI Assistant'}
        className="glow-btn-primary ml-auto flex items-center gap-2.5 rounded-full px-4 py-3 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(8,123,255,0.45)] sm:px-5 sm:py-3.5 sm:text-sm"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4" />
            <span>Close AI</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            <span>
              {visitorName ? `Ask ${siteConfig.ai.assistantName} • ${visitorName}` : `Ask ${siteConfig.ai.assistantName}`}
            </span>
          </>
        )}
      </button>
    </div>
  )
}
