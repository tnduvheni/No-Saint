import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Dismiss the loader once React has painted its first frame
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    const loader = document.getElementById('ns-loader')
    if (loader) {
      loader.classList.add('is-done')
      loader.addEventListener('transitionend', () => loader.remove(), { once: true })
    }
  })
})
