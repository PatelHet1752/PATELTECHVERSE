/**
 * Optional Vercel Serverless Proxy for your own AI backend (OpenAI-compatible or custom endpoint).
 * Keeps your AI API key private on the server.
 *
 * Vercel Environment Variables to configure when using this proxy:
 *   AI_API_URL=https://api.openai.com/v1/chat/completions  (or your own AI server URL)
 *   AI_API_KEY=your-secret-api-key
 *   AI_MODEL=gpt-4o-mini                                  (optional default model)
 *   VITE_AI_API_ENDPOINT=/api/chat
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const aiUrl = process.env.AI_API_URL
  const aiKey = process.env.AI_API_KEY

  if (!aiUrl) {
    return res.status(503).json({
      error: 'AI_API_URL is not configured in Vercel Environment Variables.',
    })
  }

  try {
    const { messages = [], model } = req.body || {}
    const headers = {
      'Content-Type': 'application/json',
      ...(aiKey ? { Authorization: `Bearer ${aiKey}` } : {}),
    }

    const upstream = await fetch(aiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: model || process.env.AI_MODEL || undefined,
        messages,
      }),
    })

    const data = await upstream.json().catch(() => null)
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: data?.error?.message || data?.error || 'Upstream AI request failed.',
      })
    }

    const reply =
      data?.reply ||
      data?.message ||
      data?.answer ||
      data?.text ||
      data?.choices?.[0]?.message?.content

    return res.status(200).json({ reply })
  } catch (err) {
    return res.status(500).json({
      error: err.message || 'Failed to connect to AI service.',
    })
  }
}
