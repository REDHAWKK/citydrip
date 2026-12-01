import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'

function WhatsAppChat() {
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    let nextExpanded = false
    let timer

    function toggle() {
      nextExpanded = !nextExpanded
      setExpanded(nextExpanded)
      timer = window.setTimeout(toggle, nextExpanded ? 5800 : 6200)
    }

    timer = window.setTimeout(toggle, 3400)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <a
      className={`whatsapp-chat${expanded ? ' is-expanded' : ''}`}
      href="https://wa.me/2347075303635?text=Hi%20City%20Drip%2C%20I%27d%20like%20to%20chat."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with City Drip on WhatsApp (opens in a new tab)"
    >
      <span className="whatsapp-chat-label" aria-hidden="true">
        Chat with us
        <span>On WhatsApp</span>
      </span>
      <span className="whatsapp-chat-icon" aria-hidden="true">
        <FaWhatsapp size={28} />
      </span>
    </a>
  )
}

export default WhatsAppChat
