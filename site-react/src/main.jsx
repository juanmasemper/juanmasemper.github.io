import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './home.css'
import { initEffects } from './animations'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

setTimeout(() => initEffects(), 120)
