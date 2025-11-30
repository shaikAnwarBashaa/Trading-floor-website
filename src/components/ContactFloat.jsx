// src/components/ContactFloat.jsx
import React from 'react'
import { FaWhatsapp, FaTelegramPlane, FaPhone } from 'react-icons/fa'

export default function ContactFloat(){
  return (
    <div className="contact-float">
      <a href="https://wa.me/your-number" style={{background:'#25D366'}} title="WhatsApp">
        <FaWhatsapp />
      </a>
      <a href="https://t.me/your-username" style={{background:'#2AABEE'}} title="Telegram">
        <FaTelegramPlane />
      </a>
      <a href="tel:+911234567890" style={{background:'#00C853'}} title="Call">
        <FaPhone />
      </a>
    </div>
  )
}
