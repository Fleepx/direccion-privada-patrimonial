import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigation } from 'react-router-dom'
import Brand from './Brand.jsx'
import LogoSwitch from './LogoSwitch.jsx'
import WhatsAppLink from './WhatsAppLink.jsx'
import { navigation as sections } from '../content.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const navigation = useNavigation()
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return undefined
    const desktop = window.matchMedia('(min-width: 1000px)')
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className="header">
      <div className="wrap header-row">
        <div className="brand-slot">
          <LogoSwitch />
          <Link to="/" viewTransition className="brand-link" onClick={close} aria-label="Dirección Privada Patrimonial, ir al inicio">
            <Brand />
          </Link>
        </div>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
          {open ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Principal">
          {sections.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} viewTransition className="nav-link" onClick={close}>
              <span className="nav-label">{item.label}<span className="nav-mark" /></span>
            </NavLink>
          ))}
          <NavLink to="/contacto" viewTransition className="nav-link" onClick={close}>
            <span className="nav-label">Contacto<span className="nav-mark" /></span>
          </NavLink>
          <WhatsAppLink className="nav-contact" onClick={close} />
        </nav>
      </div>
      {navigation.state !== 'idle' && <span className="header-progress" aria-hidden="true" />}
    </header>
  )
}
