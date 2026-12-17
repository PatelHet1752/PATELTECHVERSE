import { pricingConditions, pricingPackages } from '../data/pricing'
import { servicesData } from '../data/services'
import { siteConfig } from '../config/siteConfig'
import {
  estimateExtraFeatures,
  formatInrRange,
  formatTotalPriceRange,
  getPackageBaseRange,
} from './extraFeatureEstimator'

function formatCurrencyForPdf(priceText) {
  return String(priceText || '')
    .replace(/₹/g, 'INR ')
    .replace(/–/g, '-')
}

function buildQuoteId() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `PTV-QT-${y}${m}${d}-${rand}`
}

export function resolveQuotationDetails(selectionType, selectedId, notes = '') {
  if (selectionType === 'all') {
    const extraEstimate = estimateExtraFeatures(notes, '')
    return {
      isAllPackages: true,
      categoryLabel: 'COMPLETE PACKAGE CATALOGUE',
      title: 'All Packages & Price Distribution',
      priceDisplay: '₹30,000 – ₹1,50,000+',
      grandTotalDisplay:
        extraEstimate.extraMin > 0
          ? `Base Packages + ${formatInrRange(extraEstimate.extraMin, extraEstimate.extraMax)} Extras`
          : '₹30,000 – ₹1,50,000+',
      summary:
        'Complete overview of Basic, Standard, Premium, and Custom packages with requirement-wise price distribution.',
      packages: pricingPackages.map((pkg) => resolveQuotationDetails('package', pkg.id, '')),
      features: [],
      breakdown: [],
      extraEstimate,
      note: '',
    }
  }

  if (selectionType === 'package') {
    const pkg = pricingPackages.find((p) => p.id === selectedId) || pricingPackages[0]
    const pkg01 = pricingPackages.find((p) => p.id === 'ecommerce-website')
    const combinedFeatures =
      pkg.id === 'ecommerce-admin' && pkg01
        ? [...pkg01.features, ...pkg.features]
        : pkg.features

    const extraEstimate = estimateExtraFeatures(notes, pkg.id)
    const baseRange = getPackageBaseRange(pkg.id)
    const grandTotalDisplay = formatTotalPriceRange(
      baseRange,
      extraEstimate.extraMin,
      extraEstimate.extraMax,
    )

    return {
      isAllPackages: false,
      packageId: pkg.id,
      categoryLabel: pkg.packageCode,
      title: pkg.name,
      priceDisplay: pkg.price,
      grandTotalDisplay,
      summary: pkg.subtitle,
      features: combinedFeatures,
      breakdown: pkg.breakdown || [],
      extraEstimate,
      note: pkg.note || '',
    }
  }

  const service = servicesData.find((s) => s.id === selectedId) || servicesData[0]
  const alignedPkg = service.recommendedPackageId
    ? pricingPackages.find((p) => p.id === service.recommendedPackageId)
    : null
  const extraEstimate = estimateExtraFeatures(notes, alignedPkg?.id || '')
  const baseRange = alignedPkg
    ? getPackageBaseRange(alignedPkg.id)
    : { min: 0, max: 0, isOpenEnded: true }
  const grandTotalDisplay = alignedPkg
    ? formatTotalPriceRange(baseRange, extraEstimate.extraMin, extraEstimate.extraMax)
    : extraEstimate.extraMin > 0
      ? `Custom Scope + ${formatInrRange(extraEstimate.extraMin, extraEstimate.extraMax)} Extras`
      : service.pricingSummary

  return {
    isAllPackages: false,
    packageId: alignedPkg?.id || '',
    categoryLabel: alignedPkg
      ? `SERVICE ESTIMATE (${alignedPkg.packageCode})`
      : 'REQUIREMENT-BASED ESTIMATE',
    title: service.title,
    priceDisplay: alignedPkg ? alignedPkg.price : service.pricingSummary,
    grandTotalDisplay,
    summary: service.detailedDescription,
    features: service.highlights,
    breakdown: alignedPkg
      ? alignedPkg.breakdown
      : service.highlights.map((item) => ({
          item,
          amount: 'Per Requirement Scope',
        })),
    extraEstimate,
    note: alignedPkg
      ? `Aligned Reference: ${alignedPkg.packageCode} – ${alignedPkg.name} (${alignedPkg.price}). ${service.pricingSummary}`
      : `Ideal For: ${service.idealFor}`,
  }
}

function renderBreakdownTable(doc, ctx, breakdown, totalLabel, totalPrice, headerLeft = 'Requirement / Deliverable Module') {
  const { margin, pageWidth, contentWidth, ensureSpace } = ctx
  let y = ctx.getY()

  ensureSpace(22)
  y = ctx.getY()

  doc.setFillColor(235, 241, 250)
  doc.setDrawColor(210, 220, 235)
  doc.rect(margin, y, contentWidth, 8, 'FD')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8.8)
  doc.setTextColor(15, 23, 42)
  doc.text(headerLeft, margin + 4, y + 5.4)
  doc.text('Allocated Cost', pageWidth - margin - 4, y + 5.4, { align: 'right' })
  y += 8

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)

  breakdown.forEach((row, index) => {
    const labelText = row.item || row.label
    const itemLines = doc.splitTextToSize(labelText, contentWidth * 0.68)
    const rowHeight = Math.max(8, itemLines.length * 4.8 + 3.5)
    ctx.setY(y)
    ensureSpace(rowHeight + 2)
    y = ctx.getY()

    doc.setFillColor(
      index % 2 === 0 ? 255 : 248,
      index % 2 === 0 ? 255 : 250,
      index % 2 === 0 ? 255 : 253,
    )
    doc.setDrawColor(226, 232, 240)
    doc.rect(margin, y, contentWidth, rowHeight, 'FD')

    doc.setTextColor(30, 41, 59)
    doc.text(itemLines, margin + 4, y + 5.2)

    doc.setFont('helvetica', 'bold')
    doc.setTextColor(8, 123, 255)
    doc.text(formatCurrencyForPdf(row.amount), pageWidth - margin - 4, y + 5.2, {
      align: 'right',
    })
    doc.setFont('helvetica', 'normal')
    y += rowHeight
  })

  ctx.setY(y)
  ensureSpace(12)
  y = ctx.getY()

  doc.setFillColor(11, 18, 37)
  doc.rect(margin, y, contentWidth, 9, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.2)
  doc.setTextColor(255, 255, 255)
  doc.text(totalLabel, margin + 4, y + 6)
  doc.setTextColor(0, 217, 255)
  doc.text(formatCurrencyForPdf(totalPrice), pageWidth - margin - 4, y + 6, { align: 'right' })
  ctx.setY(y + 14)
}

function renderPackageHighlight(doc, ctx, pkg) {
  const { margin, pageWidth, contentWidth, ensureSpace } = ctx
  ensureSpace(32)
  const y = ctx.getY()
  const pdfPrice = formatCurrencyForPdf(pkg.grandTotalDisplay || pkg.priceDisplay)

  doc.setFillColor(11, 18, 37)
  doc.roundedRect(margin, y, contentWidth, 24, 3, 3, 'F')

  doc.setTextColor(0, 217, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8.5)
  doc.text(pkg.categoryLabel, margin + 6, y + 7)

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(13)
  doc.text(pkg.title, margin + 6, y + 14.5)

  doc.setTextColor(170, 180, 200)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  const summaryLines = doc.splitTextToSize(pkg.summary, contentWidth * 0.56)
  doc.text(summaryLines[0] || '', margin + 6, y + 20.5)

  doc.setTextColor(0, 217, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(pdfPrice.length > 26 ? 9.5 : 12)
  const priceLines = doc.splitTextToSize(pdfPrice, contentWidth * 0.36)
  doc.text(priceLines, pageWidth - margin - 6, y + 13.5, { align: 'right' })

  ctx.setY(y + 28)
}

/**
 * Generates and immediately downloads an official PATEL TECH VERSE Quotation PDF.
 * Automatically calculates out-of-package extra feature charges from Additional Notes.
 */
export async function generateQuotationPdf({
  clientName,
  businessName,
  phone,
  email,
  selectionType,
  selectedId,
  notes,
}) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 16
  const contentWidth = pageWidth - margin * 2

  const quoteId = buildQuoteId()
  const issueDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
  const details = resolveQuotationDetails(selectionType, selectedId, notes)

  // Header Banner
  doc.setFillColor(5, 8, 22)
  doc.rect(0, 0, pageWidth, 44, 'F')
  doc.setFillColor(8, 123, 255)
  doc.rect(0, 42, pageWidth * 0.6, 2.2, 'F')
  doc.setFillColor(0, 217, 255)
  doc.rect(pageWidth * 0.6, 42, pageWidth * 0.4, 2.2, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(20)
  doc.text(siteConfig.brandName, margin, 18)

  doc.setTextColor(0, 217, 255)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.text(`${siteConfig.tagline}  |  ${siteConfig.statement}`, margin, 26)

  doc.setTextColor(170, 180, 200)
  doc.setFontSize(8.5)
  doc.text(
    details.isAllPackages ? 'ALL PACKAGES & PRICE DISTRIBUTION' : 'OFFICIAL QUOTATION DOCUMENT',
    margin,
    34,
  )

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text('QUOTATION', pageWidth - margin, 16, { align: 'right' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(170, 180, 200)
  doc.text(`Ref: ${quoteId}`, pageWidth - margin, 23, { align: 'right' })
  doc.text(`Date: ${issueDate}`, pageWidth - margin, 29, { align: 'right' })
  doc.text('Validity: 15 Days', pageWidth - margin, 35, { align: 'right' })

  let y = 54
  const ctx = {
    margin,
    pageWidth,
    contentWidth,
    getY: () => y,
    setY: (val) => {
      y = val
    },
    ensureSpace: (neededHeight) => {
      if (y + neededHeight > pageHeight - 24) {
        doc.addPage()
        y = 20
      }
    },
  }

  // Client Info Card
  doc.setFillColor(244, 247, 252)
  doc.setDrawColor(214, 224, 240)
  const clientCardHeight = 31
  doc.roundedRect(margin, y, contentWidth, clientCardHeight, 3, 3, 'FD')

  doc.setTextColor(8, 123, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8.5)
  doc.text('PREPARED FOR', margin + 5, y + 7)

  doc.setTextColor(15, 23, 42)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11.5)
  doc.text(clientName.trim(), margin + 5, y + 14)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.setTextColor(71, 85, 105)
  doc.text(`Business: ${businessName.trim()}`, margin + 5, y + 20)

  const contactBits = [phone?.trim(), email?.trim()].filter(Boolean)
  doc.text(
    contactBits.length > 0
      ? `Contact: ${contactBits.join('  |  ')}`
      : 'Generated via Instant Quotation System',
    margin + 5,
    y + 26,
  )
  y += clientCardHeight + 9

  if (details.isAllPackages) {
    details.packages.forEach((pkg) => {
      renderPackageHighlight(doc, ctx, pkg)
      renderBreakdownTable(
        doc,
        ctx,
        pkg.breakdown,
        `${pkg.categoryLabel} (${pkg.title}) Total`,
        pkg.priceDisplay,
      )
      if (pkg.note) {
        const noteLines = doc.splitTextToSize(formatCurrencyForPdf(pkg.note), contentWidth - 10)
        const noteH = noteLines.length * 4.5 + 5
        ctx.ensureSpace(noteH + 6)
        doc.setFillColor(254, 249, 195)
        doc.setDrawColor(250, 204, 21)
        doc.roundedRect(margin, y, contentWidth, noteH, 2, 2, 'FD')
        doc.setTextColor(113, 63, 18)
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(8.4)
        doc.text(noteLines, margin + 5, y + 4.8)
        y += noteH + 6
      }
    })
  } else {
    renderPackageHighlight(doc, ctx, details)

    if (details.breakdown.length > 0) {
      ctx.ensureSpace(16)
      doc.setTextColor(15, 23, 42)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(11)
      doc.text('Base Price Distribution (By Requirement)', margin, y)
      y += 5
      renderBreakdownTable(
        doc,
        ctx,
        details.breakdown,
        'Base Package / Service Estimate',
        details.priceDisplay,
      )
    }
  }

  // Out-of-Package Additional Features Table (calculated automatically from Additional Notes)
  const { addOns, includedItems, extraMin } = details.extraEstimate || {
    addOns: [],
    includedItems: [],
    extraMin: 0,
  }

  if (addOns.length > 0 || includedItems.length > 0) {
    ctx.ensureSpace(20)
    doc.setTextColor(15, 23, 42)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.text('Additional Requested Features (Real-Life Est. Range — Not Fixed)', margin, y)
    y += 5

    const combinedAddOnRows = [...addOns, ...includedItems]
    renderBreakdownTable(
      doc,
      ctx,
      combinedAddOnRows,
      extraMin > 0 ? 'Estimated Total (Base + Real-Life Add-on Range)' : 'Total Investment',
      details.grandTotalDisplay,
      'Extra Function / Custom Add-on',
    )
  }

  if (!details.isAllPackages) {
    ctx.ensureSpace(20)
    doc.setTextColor(15, 23, 42)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.text('Included Deliverables Checklist', margin, y)
    y += 5
    doc.setDrawColor(226, 232, 240)
    doc.line(margin, y, pageWidth - margin, y)
    y += 5.5

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.2)

    details.features.forEach((feature) => {
      const wrapped = doc.splitTextToSize(feature, contentWidth - 10)
      ctx.ensureSpace(wrapped.length * 4.8 + 2.5)
      doc.setFillColor(8, 123, 255)
      doc.circle(margin + 2.5, y - 1.2, 1.0, 'F')
      doc.setTextColor(30, 41, 59)
      doc.text(wrapped, margin + 7, y)
      y += wrapped.length * 4.8 + 1.8
    })

    if (details.note) {
      const noteText = formatCurrencyForPdf(details.note)
      const noteLines = doc.splitTextToSize(noteText, contentWidth - 10)
      const noteBoxH = noteLines.length * 4.8 + 6
      ctx.ensureSpace(noteBoxH + 6)
      y += 2
      doc.setFillColor(254, 249, 195)
      doc.setDrawColor(250, 204, 21)
      doc.roundedRect(margin, y, contentWidth, noteBoxH, 2, 2, 'FD')
      doc.setTextColor(113, 63, 18)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(8.6)
      doc.text(noteLines, margin + 5, y + 5.2)
      y += noteBoxH + 6
    } else {
      y += 4
    }
  }

  // Optional Notes from user
  if (notes && notes.trim()) {
    const cleanNotes = doc.splitTextToSize(notes.trim(), contentWidth - 10)
    const boxH = cleanNotes.length * 4.8 + 6
    ctx.ensureSpace(boxH + 16)
    doc.setTextColor(15, 23, 42)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.text('Client Requirements / Additional Notes', margin, y)
    y += 4.5
    doc.setFillColor(248, 250, 252)
    doc.setDrawColor(214, 224, 240)
    doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD')
    doc.setTextColor(51, 65, 85)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.text(cleanNotes, margin + 5, y + 5.2)
    y += boxH + 8
  }

  // Pricing Conditions & Terms
  ctx.ensureSpace(44)
  doc.setTextColor(15, 23, 42)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.text('Pricing Conditions & Terms', margin, y)
  y += 4.5
  doc.setDrawColor(226, 232, 240)
  doc.line(margin, y, pageWidth - margin, y)
  y += 5.5

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.6)
  doc.setTextColor(71, 85, 105)

  pricingConditions.forEach((condition, idx) => {
    const line = `${idx + 1}. ${condition}`
    const wrapped = doc.splitTextToSize(line, contentWidth - 4)
    ctx.ensureSpace(wrapped.length * 4.5 + 2)
    doc.text(wrapped, margin + 2, y)
    y += wrapped.length * 4.5 + 1.6
  })

  // Footer on every page
  const totalPages = doc.getNumberOfPages()
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i)
    doc.setDrawColor(226, 232, 240)
    doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(100, 116, 139)
    doc.text(
      `${siteConfig.brandName} | ${siteConfig.contact.phone} | ${siteConfig.contact.email}`,
      margin,
      pageHeight - 10,
    )
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 10, {
      align: 'right',
    })
  }

  const safeBusinessSlug = businessName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const prefix = details.isAllPackages ? 'PATEL-TECH-VERSE-All-Quotations' : 'PATEL-TECH-VERSE-Quotation'
  const fileName = `${prefix}-${safeBusinessSlug || quoteId}.pdf`

  doc.save(fileName)
  return { fileName, quoteId }
}
