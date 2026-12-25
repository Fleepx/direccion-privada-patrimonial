import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import WhatsAppLink from './WhatsAppLink.jsx'
import { company, phoneLink } from '../content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Administración y cuidado de propiedades</p>
        </div>
        <address>
          <h2>Atención</h2>
          <WhatsAppLink className="footer-whatsapp" />
          <a href={phoneLink}>{company.phone}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </address>
        <address>
          <h2>Oficina</h2>
          <p>{company.address}<br />{company.city}</p>
          <p>{company.hours}</p>
        </address>
      </div>
      <div className="wrap footer-legal">
        <p>© {new Date().getFullYear()} {company.legalName}</p>
        <ul>
          <li><Link to="/terminos" viewTransition>Términos y condiciones</Link></li>
          <li><Link to="/privacidad" viewTransition>Política de privacidad</Link></li>
        </ul>
      </div>
    </footer>
  )
}
