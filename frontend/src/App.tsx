import React, { useState } from 'react'
import UrlInput from './components/UrlInput'
import WordCloud3D from './components/WordCloud3D'
import { analyze, WordItem } from './api'

export default function App() {
  const [items, setItems] = useState<WordItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async (url: string) => {
    setError(null)
    setLoading(true)
    try {
      const res = await analyze(url)
      setItems(res)
    } catch (err: any) {
      setError(err?.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>3D WORD CLOUD GENERATION</h1>
      <p className="subtitle">Visualize article keywords as an interactive 3D word cloud</p>
      
      <div className="input-section">
        <UrlInput onAnalyze={handleAnalyze} loading={loading} />
      </div>

      <div className="canvas-section">
        <WordCloud3D items={items} loading={loading} error={error} />
      </div>
    </div>
  )
}
