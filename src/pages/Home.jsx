import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from '@phosphor-icons/react'
import ConsultBanner from '../components/ConsultBanner.jsx'
import HeroSlides from '../components/HeroSlides.jsx'
import Reveal from '../components/Reveal.jsx'
import { photos, photoSources } from '../photos.js'

const paths = [
  { to: '/membresias', photo: photos.memberships, title: 'Delegar el cuidado de mi hogar', label: 'Ver membresías' },
  { to: '/servicios', photo: photos.services, title: 'Resolver un trabajo puntual', label: 'Ver servicios' },
  { to: '/nuestra-empresa', photo: photos.about, title: '¿Quiénes somos?', label: 'Conocer la empresa' },
]

const showNext = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('necesidades').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroSlides />
        <div className="wrap hero-content">
          <h1>
            <span>Su propiedad,</span>{' '}
            <span>bajo una gestión de mantenimiento integral.</span>
          </h1>
          <p className="lead">Administración, inspección y coordinación de servicios de mantenimiento de infraestructura residencial, con un solo interlocutor.</p>
          <Link to="/contacto" viewTransition className="button button-gold">
            Contáctenos<ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <button type="button" className="hero-next" aria-label="Ver más" onClick={showNext}><ArrowDown size={24} aria-hidden="true" /></button>
      </section>

      <Reveal as="section" id="necesidades" className="wrap section" aria-labelledby="paths-title">
        <h2 id="paths-title" className="section-title"><span>Nuestros servicios</span></h2>
        <ul className="paths">
          {paths.map((path) => (
            <li key={path.to}>
              <Link to={path.to} viewTransition className="path">
                <img
                  className="path-image"
                  {...photoSources(path.photo, [640, 960, 1440])}
                  sizes="(min-width: 1000px) 720px, 100vw"
                  alt=""
                  loading="lazy"
                />
                <span className="path-title">{path.title}</span>
                <span className="path-label">{path.label}<ArrowRight size={20} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <ConsultBanner title="¿Tienes alguna consulta?" text="Estamos disponibles para asesorar y encontrar la membresía que mejor se adapte a sus necesidades." label="Contáctenos" />
    </>
  )
}
