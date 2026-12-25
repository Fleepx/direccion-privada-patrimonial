import { WhatsappLogo } from '@phosphor-icons/react'
import { whatsappLink } from '../content.js'

export default function WhatsAppLink({ children = 'WhatsApp', topic, ...props }) {
  return (
    <a href={whatsappLink(topic)} target="_blank" rel="noopener noreferrer" {...props}>
      <WhatsappLogo size={24} aria-hidden="true" />
      {children}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  )
}
