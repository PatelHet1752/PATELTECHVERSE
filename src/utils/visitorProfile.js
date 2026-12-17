const VISITOR_NAME_KEY = 'ptv_visitor_name'

export function getVisitorName() {
  try {
    return (window.localStorage.getItem(VISITOR_NAME_KEY) || '').trim()
  } catch {
    return ''
  }
}

export function saveVisitorName(name) {
  const clean = (name || '').trim().replace(/\s+/g, ' ')
  if (!clean || clean.length < 2) return ''
  try {
    window.localStorage.setItem(VISITOR_NAME_KEY, clean)
  } catch {
    // Ignore storage errors in restricted environments
  }
  return clean
}

export function clearVisitorName() {
  try {
    window.localStorage.removeItem(VISITOR_NAME_KEY)
  } catch {
    // Ignore storage errors
  }
}

/**
 * Extracts a visitor's name when introduced naturally in chat
 * (e.g., "my name is Rahul", "I am Priya Patel", "call me Karan").
 */
export function extractNameFromMessage(text) {
  const match = text
    .trim()
    .match(/^(?:hi[,!]?\s*|hello[,!]?\s*)?(?:my name is|i am|i'm|im|call me|this is)\s+([a-zA-Z][a-zA-Z\s.'-]{1,40})$/i)
  if (!match) return ''
  return match[1].trim().replace(/[.,!?]+$/, '')
}
