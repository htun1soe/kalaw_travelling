import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { startHomeTraffic } from './homeTraffic.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const stopHomeTraffic = startHomeTraffic()
if (import.meta.hot && stopHomeTraffic) import.meta.hot.dispose(stopHomeTraffic)
