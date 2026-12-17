const LOCAL_STATS_KEY = 'ptv_local_quotation_stats'
const STATS_UPDATED_EVENT = 'ptv:quotation-stats-updated'

function readLocalStats() {
  try {
    const raw = window.localStorage.getItem(LOCAL_STATS_KEY)
    if (!raw) return { views: 0, downloads: 0 }
    const parsed = JSON.parse(raw)
    return {
      views: Math.max(0, Number(parsed?.views || 0)),
      downloads: Math.max(0, Number(parsed?.downloads || 0)),
    }
  } catch {
    return { views: 0, downloads: 0 }
  }
}

function writeLocalStats(stats) {
  try {
    window.localStorage.setItem(LOCAL_STATS_KEY, JSON.stringify(stats))
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function notifyListeners(payload) {
  window.dispatchEvent(new CustomEvent(STATS_UPDATED_EVENT, { detail: payload }))
}

export async function fetchQuotationStats() {
  try {
    const res = await fetch('/api/quotation-stats', { cache: 'no-store' })
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error('Stats API unavailable')
    }
    const data = await res.json()
    if (data?.configured) {
      const result = {
        views: Number(data.views || 0),
        downloads: Number(data.downloads || 0),
        isGlobalLive: true,
      }
      notifyListeners(result)
      return result
    }
  } catch {
    // Local dev or unconfigured backend falls back to accurate local device counter
  }

  const local = readLocalStats()
  return { ...local, isGlobalLive: false }
}

export async function trackQuotationEvent(event) {
  if (event !== 'view' && event !== 'download') {
    return fetchQuotationStats()
  }

  try {
    const res = await fetch('/api/quotation-stats', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ event }),
    })
    const contentType = res.headers.get('content-type') || ''
    if (res.ok && contentType.includes('application/json')) {
      const data = await res.json()
      if (data?.configured) {
        const result = {
          views: Number(data.views || 0),
          downloads: Number(data.downloads || 0),
          isGlobalLive: true,
        }
        notifyListeners(result)
        return result
      }
    }
  } catch {
    // Fall back to local counter when remote DB is not yet configured
  }

  const current = readLocalStats()
  const updated = {
    views: event === 'view' ? current.views + 1 : current.views,
    downloads: event === 'download' ? current.downloads + 1 : current.downloads,
  }
  writeLocalStats(updated)
  const payload = { ...updated, isGlobalLive: false }
  notifyListeners(payload)
  return payload
}

export function subscribeQuotationStats(callback) {
  const handler = (e) => {
    if (e?.detail) callback(e.detail)
  }
  window.addEventListener(STATS_UPDATED_EVENT, handler)
  return () => window.removeEventListener(STATS_UPDATED_EVENT, handler)
}
