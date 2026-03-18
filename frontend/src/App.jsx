import { useState } from 'react'

function App() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const medicinalUses = {
    'Tulsi': 'Antibacterial, Anti-inflammatory, Stress relief, Respiratory aid, Immunity booster',
    'Neem': 'Antifungal, Blood purifier, Skin diseases, Fever, Dental health',
    'Aloevera': 'Burns treatment, Skin healing, Digestive health, Anti-aging, Wound healing',
    'Turmeric': 'Anti-inflammatory, Antioxidant, Wound healing, Arthritis, Digestive aid',
    'Ginger': 'Nausea relief, Anti-inflammatory, Digestive aid, Cold and flu, Pain relief',
    'Mint': 'Digestive aid, Headache relief, Respiratory health, Antibacterial',
    'Guava': 'Immunity booster, Digestion, Diabetes management, Heart health',
    'Hibiscus': 'Blood pressure, Liver health, Cholesterol reduction, Antioxidant',
    'Jasmine': 'Stress relief, Antiseptic, Skin health, Antidepressant',
    'Amla': 'Vitamin C source, Hair health, Immunity, Digestion, Anti-aging',
    'Curry': 'Digestion, Antioxidant, Anti-inflammatory, Hair health',
    'Papaya': 'Digestion, Wound healing, Anti-inflammatory, Immunity',
    'Lemon': 'Vitamin C, Digestion, Immunity, Skin health, Antibacterial',
    'Eucalyptus': 'Respiratory health, Antibacterial, Pain relief, Fever reduction',
    'Rose': 'Skin health, Stress relief, Antioxidant, Digestive aid'
  }

  const getConfidenceBadge = (confidence) => {
    if (confidence >= 70) return 'High Confidence'
    if (confidence >= 40) return 'Medium Confidence'
    return 'Low Confidence'
  }

  const getBadgeClass = (confidence) => {
    if (confidence >= 70) return 'badge-high'
    if (confidence >= 40) return 'badge-medium'
    return 'badge-low'
  }

  const handleImageSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file)
      setError(null)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target.result)
      }
      reader.readAsDataURL(file)
    } else {
      setError('Please select a valid image file')
    }
  }

  const handleFileInput = (e) => {
    const file = e.target.files?.[0]
    if (file) handleImageSelect(file)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => {
    setDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleImageSelect(file)
  }

  const handleTilt = (e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8

    card.style.setProperty('--rotateX', `${rotateX}deg`)
    card.style.setProperty('--rotateY', `${rotateY}deg`)
    card.style.setProperty('--glowX', `${(x / rect.width) * 100}%`)
    card.style.setProperty('--glowY', `${(y / rect.height) * 100}%`)
  }

  const resetTilt = (e) => {
    const card = e.currentTarget
    card.style.setProperty('--rotateX', '0deg')
    card.style.setProperty('--rotateY', '0deg')
    card.style.setProperty('--glowX', '50%')
    card.style.setProperty('--glowY', '50%')
  }

  const handleIdentify = async () => {
    if (!selectedImage) {
      setError('Please select an image first')
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('image', selectedImage)

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Failed to predict plant')
      }

      const data = await response.json()
      if (data.success) {
        setPredictions(data.predictions)
      } else {
        setError(data.error || 'Prediction failed')
      }
    } catch (err) {
      setError('Error connecting to server. Make sure the backend is running on http://localhost:5000')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setSelectedImage(null)
    setPreview(null)
    setPredictions(null)
    setError(null)
  }

  const mainPrediction = predictions?.[0]

  return (
    <div className="app-shell">
      <div className="bg-orb orb-one"></div>
      <div className="bg-orb orb-two"></div>
      <div className="bg-orb orb-three"></div>
      <div className="noise-layer"></div>

      <div className="container">
        <div className="header">
          <div className="header-content">
            <span className="leaf-icon">🌿</span>
            <h1>PlantID</h1>
          </div>
          <p>Medicinal Plant Identification using AI</p>
          <div className="hero-chips">
            <span>78 Species Model</span>
            <span>Real-Time Detection</span>
            <span>Ayurvedic Insights</span>
          </div>
        </div>

        {error && (
          <div className="error-message">
            <strong>Unable to complete prediction</strong>
            {error}
          </div>
        )}

        {!predictions ? (
          <div
            className="upload-container three-d-panel"
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <div
              className={`upload-zone ${dragOver ? 'dragover' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <div className="upload-icon">📸</div>
              <h3>Drop your plant image here</h3>
              <p>Tap or click to browse from your device</p>
              <p className="zone-note">Supported formats: JPG, PNG, GIF, WebP</p>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileInput}
              />
            </div>

            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Preview" />
                <p className="preview-text">Image is ready for AI analysis</p>
              </div>
            )}

            <div className="button-group">
              <button
                className="identify-btn"
                onClick={handleIdentify}
                disabled={!selectedImage || loading}
                title="Run AI identification"
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span className="btn-glow"></span>
                    Identify Plant
                  </>
                )}
              </button>
              {selectedImage && (
                <button className="clear-btn" onClick={handleClear} title="Reset image">
                  Clear
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="results-container">
            <div
              className="main-result three-d-panel"
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
            >
              <div className="result-kicker">Top Match</div>
              <h2>{mainPrediction.name}</h2>

              <div className="confidence-container">
                <div className="confidence-label">
                  <span>Confidence Level</span>
                  <span>{mainPrediction.confidence.toFixed(1)}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${mainPrediction.confidence}%` }}
                  ></div>
                </div>
              </div>

              <div className={`confidence-badge ${getBadgeClass(mainPrediction.confidence)}`}>
                {getConfidenceBadge(mainPrediction.confidence)}
              </div>

              <div className="medicinal-uses">
                <h4>Medicinal Uses</h4>
                <p>{medicinalUses[mainPrediction.name] || 'Medicinal data coming soon'}</p>
              </div>

              <div className="confidence-chart">
                <h3>Confidence Visualization</h3>
                {predictions.map((pred, idx) => (
                  <div key={pred.name} className="chart-row">
                    <div className="chart-title">{idx + 1}. {pred.name}</div>
                    <div className="chart-track">
                      <div className="chart-fill" style={{ width: `${pred.confidence}%` }}></div>
                    </div>
                    <div className="chart-value">{pred.confidence.toFixed(1)}%</div>
                  </div>
                ))}
              </div>

              <div className="top-predictions">
                <h3>Other Likely Matches</h3>
                {predictions.map((pred, idx) => (
                  <div key={idx} className="prediction-card" style={{ animationDelay: `${idx * 0.12}s` }}>
                    <h3>{idx === 0 ? 'Primary' : 'Alternative'}: {pred.name}</h3>
                    <div className="prediction-confidence">
                      <span className="confidence-percent">{pred.confidence.toFixed(1)}%</span>
                      <div className="small-progress">
                        <div className="small-progress-fill" style={{ width: `${pred.confidence}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="button-group result-actions">
                <button className="clear-btn" onClick={handleClear} title="Analyze another image">
                  Try Another Image
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="how-it-works">
          <h3>How PlantID Works</h3>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-icon">Upload</div>
              <h4>Capture or Upload</h4>
              <p>Upload a clear image of leaves, stem, or flower.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-icon">Analyze</div>
              <h4>AI Processing</h4>
              <p>The neural model extracts visual botanical features.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-icon">Result</div>
              <h4>Actionable Insight</h4>
              <p>Get ranked plant predictions and medicinal context.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
