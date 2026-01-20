import React, { useState } from 'react'

type Props = {
  onAnalyze: (url: string) => Promise<void>
  loading?: boolean
}

const SAMPLE_URLS = [
  'https://tdwi.org/articles/2025/09/10/adv-all-future-of-cx-is-predictive.aspx',
  'https://en.wikipedia.org/wiki/Machine_learning',
]

export default function UrlInput({ onAnalyze, loading }: Props){
  const [url, setUrl] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLocalError(null)
    if (!url || !url.trim()) {
      setLocalError('Please enter a valid URL')
      return
    }
    await onAnalyze(url.trim())
  }

  const handleSampleClick = (sampleUrl: string) => {
    setUrl(sampleUrl)
    setLocalError(null)
  }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
        <input
          type="text"
          value={url}
          onChange={e=>setUrl(e.target.value)}
          placeholder="Enter article URL (e.g., https://www.nytimes.com/...)"
          disabled={loading}
        />
        <button 
          type="submit" 
          disabled={!!loading}
          className="analyze-btn"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>
      
      {localError && <div className="error-message">{localError}</div>}
      
      <div className="samples-section">
        <p className="samples-label">Quick Examples:</p>
        <div className="samples-grid">
          {SAMPLE_URLS.map((sampleUrl, idx) => {
            const labels = ['Artificial Intelligence', 'Machine Learning', 'Climate Change', 'Space Exploration'];
            return (
              <button
                key={sampleUrl}
                type="button"
                onClick={() => handleSampleClick(sampleUrl)}
                disabled={loading}
                className="sample-btn"
                title={sampleUrl}
              >
                {labels[idx]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  )
}



