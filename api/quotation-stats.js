/**
 * Live Quotation Views & Downloads Counter (Vercel Serverless Function).
 *
 * Persists global cross-visitor counts using Upstash Redis / Vercel KV REST API.
 * Configure in Vercel Environment Variables (or connect Upstash Redis in Vercel Storage):
 *   KV_REST_API_URL / KV_REST_API_TOKEN   (or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN)
 */
const VIEWS_KEY = 'ptv:quotation:views'
const DOWNLOADS_KEY = 'ptv:quotation:downloads'

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
  return { url: url.replace(/\/$/, ''), token }
}

async function runRedisPipeline(url, token, commands) {
  const response = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  })

  if (!response.ok) {
    throw new Error(`Redis REST error (${response.status})`)
  }
  return response.json()
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0')

  const { url, token } = getRedisConfig()
  if (!url || !token) {
    return res.status(200).json({
      configured: false,
      source: 'unconfigured',
      views: 0,
      downloads: 0,
    })
  }

  try {
    if (req.method === 'GET') {
      const results = await runRedisPipeline(url, token, [
        ['GET', VIEWS_KEY],
        ['GET', DOWNLOADS_KEY],
      ])
      return res.status(200).json({
        configured: true,
        source: 'live-db',
        views: Number(results?.[0]?.result || 0),
        downloads: Number(results?.[1]?.result || 0),
      })
    }

    if (req.method === 'POST') {
      const { event } = req.body || {}
      if (event !== 'view' && event !== 'download') {
        return res.status(400).json({ error: 'Invalid event. Use "view" or "download".' })
      }

      const targetKey = event === 'download' ? DOWNLOADS_KEY : VIEWS_KEY
      const results = await runRedisPipeline(url, token, [
        ['INCR', targetKey],
        ['GET', VIEWS_KEY],
        ['GET', DOWNLOADS_KEY],
      ])

      return res.status(200).json({
        configured: true,
        source: 'live-db',
        views: Number(results?.[1]?.result || 0),
        downloads: Number(results?.[2]?.result || 0),
      })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (err) {
    return res.status(500).json({
      configured: true,
      error: err.message || 'Failed to read/update quotation stats.',
    })
  }
}
