import { useState } from 'react'
import './App.css'

interface ContentAnalysis {
  score: number
  indicators: string[]
  verdict: 'human' | 'ai' | 'uncertain'
}

function App() {
  const [content, setContent] = useState('')
  const [analysis, setAnalysis] = useState<ContentAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeContent = () => {
    setIsAnalyzing(true)
    
    // Simulate AI detection analysis
    setTimeout(() => {
      const indicators: string[] = []
      let score = 50

      // Check for common AI patterns
      const aiPatterns = [
        { pattern: /\b(delve|leverage|robust|comprehensive)\b/gi, name: 'Corporate AI buzzwords', weight: 15 },
        { pattern: /\b(it's worth noting|it's important to|furthermore|moreover)\b/gi, name: 'AI transitional phrases', weight: 12 },
        { pattern: /\.\s+[A-Z]/g, name: 'Overly formal structure', weight: 8 },
        { pattern: /\b(as an AI|I don't have|I cannot)\b/gi, name: 'AI self-reference', weight: 30 },
      ]

      const humanPatterns = [
        { pattern: /\b(lol|omg|wtf|tbh|imo)\b/gi, name: 'Casual internet slang', weight: -15 },
        { pattern: /[!]{2,}|[?]{2,}/g, name: 'Emotional punctuation', weight: -10 },
        { pattern: /\b(I'm|don't|can't|won't)\b/g, name: 'Contractions', weight: -8 },
      ]

      aiPatterns.forEach(({ pattern, name, weight }) => {
        const matches = content.match(pattern)
        if (matches && matches.length > 0) {
          indicators.push(`${name} (${matches.length} occurrences)`)
          score += weight
        }
      })

      humanPatterns.forEach(({ pattern, name, weight }) => {
        const matches = content.match(pattern)
        if (matches && matches.length > 0) {
          indicators.push(`${name} (${matches.length} occurrences)`)
          score += weight
        }
      })

      // Length analysis
      if (content.length > 500) {
        indicators.push('Long-form content')
        score += 5
      }

      // Sentence variety
      const sentences = content.split(/[.!?]+/)
      const avgLength = sentences.reduce((sum, s) => sum + s.trim().split(/\s+/).length, 0) / sentences.length
      if (avgLength > 20) {
        indicators.push('Complex sentence structure')
        score += 10
      }

      score = Math.max(0, Math.min(100, score))

      let verdict: 'human' | 'ai' | 'uncertain' = 'uncertain'
      if (score > 65) verdict = 'ai'
      else if (score < 35) verdict = 'human'

      setAnalysis({ score, indicators, verdict })
      setIsAnalyzing(false)
    }, 1500)
  }

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'ai': return '#ff6b6b'
      case 'human': return '#51cf66'
      default: return '#ffd93d'
    }
  }

  const getVerdictText = (verdict: string) => {
    switch (verdict) {
      case 'ai': return '🤖 Likely AI-Generated'
      case 'human': return '✍️ Likely Human-Written'
      default: return '🤔 Uncertain'
    }
  }

  return (
    <div className="app">
      <header>
        <h1>🛡️ Cognitive Shield</h1>
        <p className="tagline">Your Intention Firewall Against AI Slop</p>
      </header>

      <main>
        <div className="input-section">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste content here to analyze if it's AI-generated or human-written..."
            rows={10}
          />
          <button 
            onClick={analyzeContent} 
            disabled={!content.trim() || isAnalyzing}
            className="analyze-btn"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Content'}
          </button>
        </div>

        {analysis && (
          <div className="results">
            <div className="verdict" style={{ backgroundColor: getVerdictColor(analysis.verdict) }}>
              <h2>{getVerdictText(analysis.verdict)}</h2>
              <div className="score">
                <div className="score-label">AI Probability Score</div>
                <div className="score-value">{analysis.score}%</div>
              </div>
            </div>

            <div className="indicators">
              <h3>Detection Indicators:</h3>
              {analysis.indicators.length > 0 ? (
                <ul>
                  {analysis.indicators.map((indicator, idx) => (
                    <li key={idx}>{indicator}</li>
                  ))}
                </ul>
              ) : (
                <p className="no-indicators">No strong indicators detected</p>
              )}
            </div>

            <div className="info-box">
              <strong>How it works:</strong> Cognitive Shield analyzes linguistic patterns, 
              structure, and stylistic markers commonly found in AI-generated vs. human-written content. 
              This is a demonstration MVP - production systems would use advanced ML models.
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>Built for 2026 • Filtering AI Slop Since Today</p>
      </footer>
    </div>
  )
}

export default App
