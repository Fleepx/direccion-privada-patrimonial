import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { company } from './content.js'

const titles = {
  '/': 'Administración y cuidado de propiedades',
  '/servicios': 'Servicios',
  '/membresias': 'Membresías',
  '/nuestra-empresa': 'Nuestra empresa',
  '/contacto': 'Contacto',
  '/terminos': 'Términos y condiciones',
  '/privacidad': 'Política de privacidad',
}

const scrollKey = (location) => (location.key === 'default' ? `${location.pathname}:${performance.timeOrigin}` : location.key)

export default function App() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
    document.title = `${titles[path] ?? 'Página no encontrada'} | ${company.name}`
    if (previousPath.current !== pathname) {
      previousPath.current = pathname
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main">Ir al contenido</a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
