import { useEffect } from 'react'
import { siteConfig } from '../../config/siteConfig'

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export default function Seo({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.brandName}`
      : `${siteConfig.brandName} | ${siteConfig.tagline}`
    const canonicalUrl = `${siteConfig.siteUrl.replace(/\/$/, '')}${path}`

    document.title = fullTitle

    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description })
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: description,
      })
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: description,
      })
    }

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle })
    upsertLink('canonical', canonicalUrl)
  }, [title, description, path])

  return null
}
