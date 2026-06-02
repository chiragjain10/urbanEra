import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'

// Two WhatsApp numbers with country code (India +91)
const WHATSAPP_NUMBERS = ['918770112022', '919200303900']
const MESSAGE = encodeURIComponent('Hello! I would like to know more about your design services.')

const FloatingWhatsApp = () => {
  const href1 = `https://wa.me/${WHATSAPP_NUMBERS[0]}?text=${MESSAGE}`
  const href2 = `https://wa.me/${WHATSAPP_NUMBERS[1]}?text=${MESSAGE}`
  return (
    <div
      aria-label="Chat on WhatsApp"
      className="fixed z-50 right-4 bottom-4 sm:right-6 sm:bottom-6 group"
    >
      <div className="relative flex flex-col items-end gap-2">
        {/* Tooltip */}
        <span className="pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-md bg-black/80 text-white text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">Chat on WhatsApp</span>

        {/* Button for number 1 */}
        <a
          href={href1}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-105 px-3 py-2 text-white"
          style={{ backgroundColor: '#25D366' }}
        >
          <FaWhatsapp size={22} />
          <span className="text-sm hidden sm:inline">WhatsApp: 8770112022</span>
        </a>

        {/* Button for number 2 */}
        <a
          href={href2}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-105 px-3 py-2 text-white"
          style={{ backgroundColor: '#25D366' }}
        >
          <FaWhatsapp size={22} />
          <span className="text-sm hidden sm:inline">WhatsApp: 9200303900</span>
        </a>
      </div>
    </div>
  )
}

export default FloatingWhatsApp
