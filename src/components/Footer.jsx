import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import WhatsAppLink from './WhatsAppLink.jsx'
import { company, phoneLink } from '../content.js'
import { useLogo } from '../logoVariant.js'

export default function Footer() {
  const logo = useLogo()
  return (
    <footer className={`footer footer-${logo}`}>
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Brand />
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
        <div className="footer-sign">
          <p className="footer-tagline">{'Administración y\u00a0cuidado de\u00a0propiedades'}</p>
          <p>© {new Date().getFullYear()} {company.legalName}</p>
        </div>
        <ul>
          <li><Link to="/terminos" viewTransition>Términos y condiciones</Link></li>
          <li><Link to="/privacidad" viewTransition>Política de privacidad</Link></li>
        </ul>
      </div>
    </footer>
  )
}
