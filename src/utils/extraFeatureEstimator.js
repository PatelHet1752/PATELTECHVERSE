import { pricingPackages } from '../data/pricing'
import { servicesData } from '../data/services'
import { siteConfig } from '../config/siteConfig'

/**
 * Real-life Indian web agency market price ranges (INR) for out-of-package add-ons.
 * Ranges are indicative (not fixed)—final charges depend on actual project scope & API complexity.
 * Any entry can be overridden via `siteConfig.customAddonPrices[id]`.
 */
export const EXTRA_FEATURE_CATALOG = [
  {
    id: 'admin-panel',
    label: 'Full Admin Dashboard (Products, Orders & Coupons)',
    minPrice: 10000,
    maxPrice: 15000,
    keywords: ['admin panel', 'admin dashboard', 'admin login', 'inventory management', 'coupon management'],
    includedIn: ['ecommerce-admin'],
  },
  {
    id: 'ai-chatbot',
    label: 'AI Chatbot / Automated Assistant Integration',
    minPrice: 10000,
    maxPrice: 20000,
    keywords: ['ai chatbot', 'ai assistant', 'chatbot', 'openai', 'gemini', 'llm', 'ai automation', 'ai agent'],
    includedIn: [],
  },
  {
    id: 'booking-system',
    label: 'Appointment / Table Booking System',
    minPrice: 6000,
    maxPrice: 12000,
    keywords: ['booking', 'appointment', 'reservation', 'slot', 'calendar'],
    includedIn: [],
  },
  {
    id: 'multi-language',
    label: 'Multi-Language Support',
    minPrice: 6000,
    maxPrice: 12000,
    keywords: ['multi-language', 'multilanguage', 'multi language', 'bilingual', 'hindi', 'gujarati', 'translation'],
    includedIn: [],
  },
  {
    id: 'custom-api',
    label: 'Custom Third-Party API / CRM Integration',
    minPrice: 6000,
    maxPrice: 15000,
    keywords: ['api integration', 'custom api', 'crm', 'erp', 'webhook', 'sms gateway', 'shipping api', 'shiprocket'],
    includedIn: [],
  },
  {
    id: 'analytics-reports',
    label: 'Custom Analytics & Exportable Reports',
    minPrice: 5000,
    maxPrice: 10000,
    keywords: ['analytics', 'reporting', 'report export', 'csv export', 'gst invoice', 'invoice generator'],
    includedIn: ['ecommerce-admin'],
  },
  {
    id: 'blog-cms',
    label: 'Dynamic Blog / CMS Module',
    minPrice: 5000,
    maxPrice: 9000,
    keywords: ['blog', 'cms', 'articles', 'news section'],
    includedIn: [],
  },
  {
    id: 'payment-gateway',
    label: 'Payment Gateway Integration (Razorpay / UPI)',
    minPrice: 4000,
    maxPrice: 8000,
    keywords: ['payment gateway', 'razorpay', 'stripe', 'upi', 'online payment'],
    includedIn: ['ecommerce-website', 'ecommerce-admin'],
  },
  {
    id: 'seo-advanced',
    label: 'Advanced Technical SEO & Schema Setup',
    minPrice: 5000,
    maxPrice: 10000,
    keywords: ['advanced seo', 'schema', 'seo pack', 'google analytics', 'search console'],
    includedIn: [],
  },
  {
    id: 'user-auth',
    label: 'Customer Portal / User Login & Profiles',
    minPrice: 5000,
    maxPrice: 10000,
    keywords: ['user login', 'customer login', 'authentication', 'otp login', 'member portal', 'signup'],
    includedIn: ['ecommerce-website', 'ecommerce-admin'],
  },
  {
    id: 'email-notifications',
    label: 'Automated Email / Order Alerts',
    minPrice: 3000,
    maxPrice: 6000,
    keywords: ['email automation', 'email alert', 'notification', 'auto email'],
    includedIn: [],
  },
  {
    id: 'whatsapp-integration',
    label: 'WhatsApp Business Chat & Lead Routing',
    minPrice: 2500,
    maxPrice: 5000,
    keywords: ['whatsapp', 'wa.me'],
    includedIn: ['premium-business'],
  },
  {
    id: 'extra-pages',
    label: 'Additional Custom Pages Pack (Up to 5 Pages)',
    minPrice: 4000,
    maxPrice: 8000,
    keywords: ['extra pages', 'more pages', 'additional pages', 'landing page'],
    includedIn: [],
  },
  {
    id: '3d-section',
    label: 'Interactive 3D Hero / Product Viewer',
    minPrice: 20000,
    maxPrice: 35000,
    keywords: ['3d', 'three.js', '3d model', '3d viewer', 'interactive 3d'],
    includedIn: ['custom-3d'],
  },
]

export const PACKAGE_ADDON_IDS = {
  'ecommerce-website': [
    'admin-panel',
    'ai-chatbot',
    'custom-api',
    'whatsapp-integration',
    'seo-advanced',
    'multi-language',
  ],
  'ecommerce-admin': [
    'ai-chatbot',
    'custom-api',
    'whatsapp-integration',
    'email-notifications',
    'seo-advanced',
    'multi-language',
  ],
  'premium-business': [
    'booking-system',
    'blog-cms',
    'ai-chatbot',
    'user-auth',
    'payment-gateway',
    'multi-language',
  ],
  'custom-3d': [
    'ai-chatbot',
    'custom-api',
    'multi-language',
    'blog-cms',
    'user-auth',
    'seo-advanced',
  ],
  all: ['ai-chatbot', 'booking-system', 'multi-language', 'custom-api', 'blog-cms', 'seo-advanced'],
}

export function formatInr(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`
}

export function formatInrRange(min, max, suffix = '') {
  if (min === max) return `${formatInr(min)}${suffix}`
  return `${formatInr(min)} – ${formatInr(max)}${suffix}`
}

export function resolveAddonPriceRange(feature) {
  const override = siteConfig.customAddonPrices?.[feature.id]
  if (typeof override === 'number' && override > 0) {
    return { min: override, max: override }
  }
  if (override && typeof override === 'object' && override.min > 0) {
    return { min: override.min, max: override.max || override.min }
  }
  return { min: feature.minPrice, max: feature.maxPrice }
}

export function resolveEffectivePackageId(selectionType, selectedId) {
  if (selectionType === 'all') return 'all'
  if (selectionType === 'package') return selectedId || 'ecommerce-website'
  const service = servicesData.find((s) => s.id === selectedId)
  return service?.recommendedPackageId || 'all'
}

export function getAddonsForSelection(selectionType, selectedId) {
  const pkgKey = resolveEffectivePackageId(selectionType, selectedId)
  const ids = PACKAGE_ADDON_IDS[pkgKey] || PACKAGE_ADDON_IDS.all
  return ids
    .map((id) => {
      const item = EXTRA_FEATURE_CATALOG.find((entry) => entry.id === id)
      if (!item) return null
      const range = resolveAddonPriceRange(item)
      return {
        ...item,
        minPrice: range.min,
        maxPrice: range.max,
        rangeText: formatInrRange(range.min, range.max),
      }
    })
    .filter(Boolean)
}

export function isAddonSelected(notes, addonLabel) {
  return (notes || '').toLowerCase().includes(addonLabel.toLowerCase())
}

export function toggleAddonInNotes(notes, addonLabel) {
  const parts = (notes || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const lowerTarget = addonLabel.toLowerCase()
  const exists = parts.some(
    (p) => p.toLowerCase() === lowerTarget || p.toLowerCase().includes(lowerTarget),
  )

  if (exists) {
    return parts
      .filter((p) => p.toLowerCase() !== lowerTarget && !p.toLowerCase().includes(lowerTarget))
      .join(', ')
  }
  return [...parts, addonLabel].join(', ')
}

export function pruneIncludedAddonsFromNotes(notes, selectionType, selectedId) {
  if (!notes || !notes.trim()) return ''
  const pkgKey = resolveEffectivePackageId(selectionType, selectedId)
  if (pkgKey === 'all') return notes

  const includedFeatures = EXTRA_FEATURE_CATALOG.filter((f) => f.includedIn.includes(pkgKey))
  if (includedFeatures.length === 0) return notes

  const parts = notes
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const filtered = parts.filter((part) => {
    const pLower = part.toLowerCase()
    return !includedFeatures.some(
      (f) => pLower === f.label.toLowerCase() || f.keywords.some((kw) => pLower === kw),
    )
  })
  return filtered.join(', ')
}

export function getPackageBaseRange(packageId) {
  switch (packageId) {
    case 'ecommerce-website':
      return { min: 30000, max: 30000, isOpenEnded: false }
    case 'ecommerce-admin':
      return { min: 40000, max: 40000, isOpenEnded: false }
    case 'premium-business':
      return { min: 50000, max: 50000, isOpenEnded: false }
    case 'custom-3d':
      return { min: 100000, max: 150000, isOpenEnded: true }
    default:
      return { min: 0, max: 0, isOpenEnded: true }
  }
}

export function formatTotalPriceRange(baseRange, extraMin = 0, extraMax = 0) {
  const minTotal = baseRange.min + extraMin
  const maxTotal = baseRange.max + extraMax

  if (baseRange.min === 0) {
    if (extraMin > 0) {
      return `Custom Base + ${formatInrRange(extraMin, extraMax)} Extras`
    }
    return 'Custom Quote (Based on Scope)'
  }

  return formatInrRange(minTotal, maxTotal, baseRange.isOpenEnded ? '+' : '')
}

/**
 * Parses Additional Notes for out-of-package requirements and calculates
 * indicative real-life Indian market price ranges (not fixed).
 */
export function estimateExtraFeatures(notesText, packageId = '') {
  const raw = (notesText || '').trim()
  if (!raw) {
    return {
      addOns: [],
      includedItems: [],
      extraMin: 0,
      extraMax: 0,
      extraRangeText: '',
    }
  }

  const lower = raw.toLowerCase()
  const addOns = []
  const includedItems = []
  const matchedSegments = []

  EXTRA_FEATURE_CATALOG.forEach((feature) => {
    const matchedKeyword = feature.keywords.find((kw) => lower.includes(kw))
    if (!matchedKeyword) return

    matchedSegments.push(matchedKeyword)

    if (packageId && feature.includedIn.includes(packageId)) {
      includedItems.push({
        id: feature.id,
        label: feature.label,
        amount: 'Included (₹0 extra)',
      })
    } else {
      const range = resolveAddonPriceRange(feature)
      addOns.push({
        id: feature.id,
        label: feature.label,
        minPrice: range.min,
        maxPrice: range.max,
        amount: `${formatInrRange(range.min, range.max)} (Est.)`,
      })
    }
  })

  const cleanedChunks = raw
    .split(/[\n,;]+|\band\b/gi)
    .map((part) => part.trim())
    .filter((part) => part.length >= 4)

  const unmatchedChunks = cleanedChunks.filter((chunk) => {
    const cLower = chunk.toLowerCase()
    const isBoilerplate =
      /^(interested in|please|need|want|add|also|with|extra|custom|for|my|the|website|app)\b/.test(
        cLower,
      ) && cLower.split(/\s+/).length <= 2
    if (isBoilerplate) return false

    const alreadyMatched = matchedSegments.some((kw) => cLower.includes(kw))
    const looksLikePackageRef = pricingPackages.some((p) => cLower.includes(p.name.toLowerCase()))
    return !alreadyMatched && !looksLikePackageRef
  })

  if (unmatchedChunks.length > 0) {
    unmatchedChunks.slice(0, 3).forEach((chunk, idx) => {
      if (addOns.length === 0 || chunk.split(/\s+/).length <= 7) {
        const shortLabel = chunk.length > 48 ? `${chunk.slice(0, 45)}...` : chunk
        addOns.push({
          id: `custom-req-${idx}`,
          label: `Custom Requirement: ${shortLabel}`,
          minPrice: 4000,
          maxPrice: 8000,
          amount: `${formatInrRange(4000, 8000)} (Est.)`,
        })
      }
    })
  }

  const extraMin = addOns.reduce((sum, item) => sum + item.minPrice, 0)
  const extraMax = addOns.reduce((sum, item) => sum + item.maxPrice, 0)

  return {
    addOns,
    includedItems,
    extraMin,
    extraMax,
    extraRangeText: extraMin > 0 ? formatInrRange(extraMin, extraMax) : '',
  }
}
