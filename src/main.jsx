import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import WhatsAppChat from './WhatsAppChat.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <WhatsAppChat />
  </StrictMode>,
)
