import { pricingConditions, pricingPackages } from '../data/pricing'
import { servicesData } from '../data/services'
import { siteConfig } from '../config/siteConfig'
import {
  EXTRA_FEATURE_CATALOG,
  estimateExtraFeatures,
  formatInrRange,
  formatTotalPriceRange,
  getPackageBaseRange,
} from './extraFeatureEstimator'

export const PATEL_SYSTEM_PROMPT = `You are ${siteConfig.ai.assistantName}, the official interactive AI agent for ${siteConfig.brandName} ("${siteConfig.tagline}" — "${siteConfig.statement}").
Be concise, professional, accurate, and action-oriented. Always quote prices in Indian Rupees (₹). Never invent fake client projects or testimonials.

Services offered:
${servicesData.map((s) => `- ${s.title}: ${s.shortDescription} (${s.pricingSummary})`).join('\n')}

Packages & Pricing:
${pricingPackages.map((p) => `- ${p.packageCode} (${p.name}): ${p.price} — ${p.subtitle}`).join('\n')}

Extra Out-of-Package Add-ons (Real-life indicative INR ranges — not fixed; final pricing depends on scope & third-party APIs):
${EXTRA_FEATURE_CATALOG.map((f) => `- ${f.label}: ${formatInrRange(f.minPrice, f.maxPrice)}`).join('\n')}

Pricing Conditions:
${pricingConditions.map((c) => `- ${c}`).join('\n')}

Available Site Actions:
- Instant Quotation PDF Generator: /quotation
- Pricing & Packages: /pricing
- Portfolio Demos: /portfolio
- Services: /services
- About: /about
- Contact & Consultation: /contact
- Direct WhatsApp: ${siteConfig.contact.whatsappUrl}
- Mobile / Dialpad: ${siteConfig.contact.phone}
- Email: ${siteConfig.contact.email}`

/**
 * Calls the user's own AI endpoint (supports custom backends, Vercel /api/chat proxy,
 * or OpenAI-compatible chat/completions JSON schemas).
 */
export async function queryCustomAi(endpoint, history, model, visitorName = '') {
  const personalizedPrompt = visitorName
    ? `${PATEL_SYSTEM_PROMPT}\n\nCurrent visitor's original name: "${visitorName}". Greet and address them warmly by this name.`
    : PATEL_SYSTEM_PROMPT

  const payload = {
    model: model || undefined,
    systemPrompt: personalizedPrompt,
    visitorName: visitorName || undefined,
    messages: [
      { role: 'system', content: personalizedPrompt },
      ...history.map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.text,
      })),
    ],
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.error || `AI endpoint returned ${response.status}`)
  }

  const replyText =
    data?.reply ||
    data?.message ||
    data?.answer ||
    data?.text ||
    data?.choices?.[0]?.message?.content

  if (!replyText || typeof replyText !== 'string') {
    throw new Error('Unexpected response format from your AI endpoint.')
  }

  return {
    text: replyText.trim(),
    actions: inferHelpfulActions(replyText),
    openPdfBuilder:
      replyText.toLowerCase().includes('pdf') || replyText.toLowerCase().includes('quotation'),
  }
}

function inferHelpfulActions(text) {
  const lower = text.toLowerCase()
  const actions = []
  if (lower.includes('pdf') || lower.includes('quot')) {
    actions.push({ label: 'Open Quotation Page', to: '/quotation' })
  }
  if (lower.includes('pric') || lower.includes('package') || lower.includes('₹')) {
    actions.push({ label: 'View Pricing', to: '/pricing' })
  }
  if (lower.includes('whatsapp') || lower.includes('contact') || lower.includes('9328449082')) {
    actions.push({ label: 'WhatsApp Chat', to: siteConfig.contact.whatsappUrl, external: true })
    actions.push({ label: `Call ${siteConfig.contact.phone}`, to: siteConfig.contact.phoneHref, external: true })
  }
  return actions.slice(0, 3)
}

function detectPreselectedPackage(q) {
  if (q.includes('3d') || q.includes('three') || q.includes('custom')) return 'custom-3d'
  if (q.includes('premium') || q.includes('business') || q.includes('corporate') || q.includes('10 page')) {
    return 'premium-business'
  }
  if (q.includes('standard') || q.includes('admin') || q.includes('inventory') || q.includes('coupon')) {
    return 'ecommerce-admin'
  }
  return 'ecommerce-website'
}

/**
 * Built-in actionable PATEL AI engine that handles site navigation,
 * package recommendations, inline PDF quotation creation, portfolio previews,
 * and direct WhatsApp/Email/Dialpad actions.
 */
export function getBuiltInAiReply(input, visitorName = '') {
  const q = input.toLowerCase().trim()
  const namePrefix = visitorName ? `${visitorName}, ` : ''
  const wantsNavigation = /\b(open|go to|navigate|take me|visit|show me)\b/.test(q)

  // Direct page navigation commands
  if (wantsNavigation) {
    if (q.includes('about')) {
      return {
        text: 'Opening the About page so you can explore our mission, vision, values, and approach.',
        navigateTo: '/about',
        actions: [{ label: 'About Us', to: '/about' }],
      }
    }
    if (q.includes('portfolio') || q.includes('demo') || q.includes('project')) {
      return {
        text: 'Opening our Portfolio showcase featuring E-Commerce, Admin Dashboard, Business, Restaurant, and 3D demo concepts.',
        navigateTo: '/portfolio',
        actions: [{ label: 'View Portfolio', to: '/portfolio' }],
      }
    }
    if (q.includes('service')) {
      return {
        text: 'Opening the Services page covering Website Development, E-Commerce, Custom Web Apps, UI/UX Design, 3D Websites, and Maintenance.',
        navigateTo: '/services',
        actions: [{ label: 'View Services', to: '/services' }],
      }
    }
    if (q.includes('pricing') || q.includes('package')) {
      return {
        text: 'Opening the Pricing page with our Basic, Standard, Premium, and Custom packages.',
        navigateTo: '/pricing',
        actions: [{ label: 'View Pricing', to: '/pricing' }],
      }
    }
    if (q.includes('contact') || q.includes('consult')) {
      return {
        text: 'Opening the Contact page where you can submit a project inquiry or message us directly via WhatsApp, Call, or Email.',
        navigateTo: '/contact',
        actions: [{ label: 'Contact Page', to: '/contact' }],
      }
    }
    if (q.includes('home')) {
      return {
        text: 'Taking you back to the Homepage.',
        navigateTo: '/',
        actions: [{ label: 'Home', to: '/' }],
      }
    }
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))\b/.test(q)) {
    return {
      text: `Hello${visitorName ? `, ${visitorName}` : ''}! Welcome to ${siteConfig.brandName}. I can handle tasks across the whole website for you—recommend a package, generate & download an instant Quotation PDF right here, open any page, or connect you via WhatsApp, Call, or Email.`,
      actions: [
        { label: 'Generate PDF Here', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
        { label: 'View Pricing', to: '/pricing' },
      ],
    }
  }

  // All Packages / All Quotations + Full Price Distribution
  if (
    q.includes('all quot') ||
    q.includes('all price') ||
    q.includes('all package') ||
    q.includes('show all') ||
    q.includes('full list')
  ) {
    const summary = pricingPackages
      .map(
        (p) =>
          `${p.packageCode} – ${p.name} (${p.price}):\n${p.breakdown.map((b) => `  • ${b.item}: ${b.amount}`).join('\n')}`,
      )
      .join('\n\n')
    return {
      text: `Here are all 4 packages with their complete requirement-wise price distribution:\n\n${summary}`,
      actions: [
        { label: 'Download All-Packages PDF', triggerPdf: true, defaultPackageId: 'all' },
        { label: 'View All on Quotation Page', to: '/quotation?mode=all' },
      ],
    }
  }

  // Instant PDF Quotation trigger inside chat
  if (
    q.includes('pdf') ||
    q.includes('quot') ||
    q.includes('estimate') ||
    q.includes('invoice') ||
    q.includes('generate')
  ) {
    const pkgId = detectPreselectedPackage(q)
    const pkg = pricingPackages.find((p) => p.id === pkgId) || pricingPackages[0]
    const extraEstimate = estimateExtraFeatures(input, pkg.id)
    const totalPrice = formatTotalPriceRange(
      getPackageBaseRange(pkg.id),
      extraEstimate.extraMin,
      extraEstimate.extraMax,
    )
    const extraLines =
      extraEstimate.addOns.length > 0
        ? `\n\nExtra Add-ons (Real-life est. range — not fixed):\n${extraEstimate.addOns.map((a) => `• ${a.label}: + ${a.amount}`).join('\n')}\nEstimated Total Range: ${totalPrice}`
        : ''

    return {
      text: `${namePrefix}I've opened the Instant Quotation PDF builder right below (pre-selected: ${pkg.packageCode} – ${pkg.name} at ${pkg.price}).${extraLines}`,
      openPdfBuilder: true,
      defaultPackageId: pkg.id,
      defaultNotes: extraEstimate.addOns.map((a) => a.label).join(', '),
      actions: [
        {
          label: 'Open Full Quotation Page',
          to: `/quotation?package=${pkg.id}${
            extraEstimate.addOns.length > 0
              ? `&notes=${encodeURIComponent(extraEstimate.addOns.map((a) => a.label).join(', '))}`
              : ''
          }`,
        },
      ],
    }
  }

  // Check if user requested out-of-package extra functions alongside any query
  const extraCheck = estimateExtraFeatures(input, detectPreselectedPackage(q))
  if (extraCheck.addOns.length > 0) {
    const pkgId = detectPreselectedPackage(q)
    const pkg = pricingPackages.find((p) => p.id === pkgId) || pricingPackages[0]
    const totalPrice = formatTotalPriceRange(
      getPackageBaseRange(pkg.id),
      extraCheck.extraMin,
      extraCheck.extraMax,
    )
    const notesStr = extraCheck.addOns.map((a) => a.label).join(', ')
    return {
      text: `${namePrefix}Here is your package estimate with real-life INR ranges for extra functions (not fixed — depends on scope):\n• Base: ${pkg.packageCode} – ${pkg.name} (${pkg.price})\n${extraCheck.addOns.map((a) => `• ${a.label}: + ${a.amount}`).join('\n')}\n\nEstimated Total: ${totalPrice}`,
      actions: [
        {
          label: `Download Quote PDF (${totalPrice})`,
          triggerPdf: true,
          defaultPackageId: pkg.id,
          defaultNotes: notesStr,
        },
        {
          label: 'Customize on Quotation Page',
          to: `/quotation?package=${pkg.id}&notes=${encodeURIComponent(notesStr)}`,
        },
      ],
    }
  }

  // 3D / Custom Interactive Websites
  if (q.includes('3d') || q.includes('three') || q.includes('interactive') || q.includes('custom package')) {
    return {
      text: 'Our Custom Package (Package 04 – 3D Interactive Website) is ₹1,00,000 – ₹1,50,000+.\nPrice Distribution:\n• 3D Concept & Spatial UI: ₹30,000 – ₹45,000\n• Three.js / R3F Interactive Elements: ₹35,000 – ₹50,000\n• Scroll Animations: ₹20,000 – ₹30,000\n• Mobile & Performance Tuning: ₹15,000 – ₹25,000+',
      actions: [
        { label: 'Generate Custom PDF Here', triggerPdf: true, defaultPackageId: 'custom-3d' },
        { label: 'Contact for Custom Scope', to: '/contact?service=3D%20Interactive%20Websites' },
      ],
    }
  }

  // Admin Panel / Standard Package
  if (
    q.includes('admin') ||
    q.includes('dashboard') ||
    q.includes('inventory') ||
    q.includes('coupon') ||
    q.includes('standard')
  ) {
    return {
      text: 'I recommend our Standard Package (Package 02) at ₹40,000:\n• Core Storefront (All Basic Features): ₹30,000\n• Secure Admin Login: ₹2,500\n• Product CRUD & Inventory: ₹3,000\n• Order & Customer Management: ₹2,500\n• Sales Overview & Coupons: ₹2,000',
      actions: [
        { label: 'Download Standard PDF', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
        { label: 'View Demo Dashboard', to: '/portfolio' },
      ],
    }
  }

  // Basic E-Commerce
  if (
    q.includes('e-commerce') ||
    q.includes('ecommerce') ||
    q.includes('shop') ||
    q.includes('store') ||
    q.includes('clothing') ||
    q.includes('fashion') ||
    q.includes('basic')
  ) {
    return {
      text: 'We have two e-commerce packages:\n• Basic (Package 01 – ₹30,000): Storefront, catalogue, cart, checkout, customer login, Razorpay & basic SEO (no advanced admin dashboard).\n• Standard (Package 02 – ₹40,000): Adds the full Admin Panel for inventory, orders, sales & coupons.',
      actions: [
        { label: 'Basic PDF (₹30,000)', triggerPdf: true, defaultPackageId: 'ecommerce-website' },
        { label: 'Standard PDF (₹40,000)', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
      ],
    }
  }

  // Business / Restaurant / Corporate -> Premium Package
  if (
    q.includes('business') ||
    q.includes('corporate') ||
    q.includes('company') ||
    q.includes('restaurant') ||
    q.includes('agency') ||
    q.includes('premium')
  ) {
    return {
      text: 'I recommend our Premium Package (Package 03 – ₹50,000) for Business Websites:\n• Premium UI/UX Design: ₹14,000\n• Up to 10 Custom Pages: ₹16,000\n• Smooth Animations: ₹7,000\n• Contact Forms & WhatsApp: ₹6,000\n• SEO & Performance: ₹7,000',
      actions: [
        { label: 'Download Premium PDF', triggerPdf: true, defaultPackageId: 'premium-business' },
        { label: 'See Demo Concepts', to: '/portfolio' },
      ],
    }
  }

  // All Packages / Pricing Overview
  if (q.includes('price') || q.includes('cost') || q.includes('package') || q.includes('plan') || q.includes('rate')) {
    return {
      text: 'Here are all 4 PATEL TECH VERSE packages:\n• Basic (Pkg 01): ₹30,000 — E-Commerce Website\n• Standard (Pkg 02): ₹40,000 — E-Commerce + Full Admin Panel\n• Premium (Pkg 03): ₹50,000 — Business Website (up to 10 pages)\n• Custom (Pkg 04): ₹1,00,000 – ₹1,50,000+ — 3D Interactive Website\nDomain, hosting, and paid APIs are separate.',
      actions: [
        { label: 'Generate Quote PDF Here', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
        { label: 'Compare on Pricing Page', to: '/pricing' },
      ],
    }
  }

  // Portfolio / Demos
  if (q.includes('portfolio') || q.includes('demo') || q.includes('work') || q.includes('sample')) {
    return {
      text: 'We showcase concept demonstrations including Patel Fashion Store (E-Commerce), Store Management Dashboard (Admin Panel), Corporate Business Website, Restaurant Website, and Nebula Audio 3D Showcase.',
      actions: [
        { label: 'Open Portfolio Page', to: '/portfolio' },
        { label: 'Download Quotation PDF', triggerPdf: true, defaultPackageId: 'ecommerce-website' },
      ],
    }
  }

  // Contact / WhatsApp / Call / Email
  if (
    q.includes('contact') ||
    q.includes('phone') ||
    q.includes('call') ||
    q.includes('whatsapp') ||
    q.includes('email') ||
    q.includes('number') ||
    q.includes('dial')
  ) {
    return {
      text: `Reach ${siteConfig.brandName} directly:\n• Mobile / WhatsApp: ${siteConfig.contact.phone}\n• Email: ${siteConfig.contact.email}\nTap any button below to open WhatsApp, Dialpad, or Email immediately.`,
      actions: [
        { label: 'WhatsApp Chat', to: siteConfig.contact.whatsappUrl, external: true },
        { label: `Call ${siteConfig.contact.phone}`, to: siteConfig.contact.phoneHref, external: true },
        { label: 'Email Us', to: siteConfig.contact.emailHref, external: true },
      ],
    }
  }

  // Services
  if (q.includes('service') || q.includes('maint') || q.includes('ui') || q.includes('ux') || q.includes('app')) {
    return {
      text: 'We offer 6 specialized services: Website Development, E-Commerce Development, Custom Web Applications, UI/UX Design, 3D Interactive Websites, and Website Maintenance.',
      actions: [
        { label: 'Explore Services', to: '/services' },
        { label: 'Generate Quote PDF', triggerPdf: true, defaultPackageId: 'premium-business' },
      ],
    }
  }

  return {
    text: `I can help you across the entire ${siteConfig.brandName} site: recommend a package (Basic ₹30,000, Standard ₹40,000, Premium ₹50,000, Custom ₹1,00,000+), generate an Instant Quotation PDF right inside this chat, open any page, or connect you directly to WhatsApp/Call (${siteConfig.contact.phone}).`,
    actions: [
      { label: 'Generate Quote PDF Here', triggerPdf: true, defaultPackageId: 'ecommerce-admin' },
      { label: 'WhatsApp Chat', to: siteConfig.contact.whatsappUrl, external: true },
    ],
  }
}
