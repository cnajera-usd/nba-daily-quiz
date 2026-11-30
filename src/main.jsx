import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ensureSession, handleGoogleRedirectError } from './lib/auth'
import { applySeason } from './utils/season'
import '@/styles/index.css'
import App from './App'

ensureSession()
handleGoogleRedirectError()
applySeason()


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)