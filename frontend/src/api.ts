export type WordItem = {
  word: string
  weight: number
}

export async function analyze(url: string): Promise<WordItem[]> {
  const res = await fetch('http://localhost:8000/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `Analyze failed: ${res.status}`)
  }
  const body = await res.json().catch(() => null)
  if (!body) return []
  if (Array.isArray(body)) return body
  if (body && body.items && Array.isArray(body.items)) return body.items
  return []
}
