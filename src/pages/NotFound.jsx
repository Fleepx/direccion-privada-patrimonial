import { Link } from 'react-router-dom'
import { ArrowRight } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import { photos } from '../photos.js'

export default function NotFound() {
  return (
    <PageHero title="No encontramos esta página" photo={photos.notFound} focus="50% 70%" tall>
      <Link to="/" viewTransition className="button button-gold">Volver al inicio<ArrowRight size={20} aria-hidden="true" /></Link>
    </PageHero>
  )
}
