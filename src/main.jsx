import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Remote photos sometimes disappear (e.g. removed from Unsplash). Swap any image that
// fails to load for a local placeholder instead of showing broken-image alt text.
const FALLBACK_IMG = '/placeholder.svg'
window.addEventListener('error', (e) => {
  const img = e.target
  if (img instanceof HTMLImageElement && !img.src.endsWith(FALLBACK_IMG)) {
    img.removeAttribute('srcset')
    img.src = FALLBACK_IMG
  }
}, true)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
