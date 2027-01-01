import ConsultBanner from '../components/ConsultBanner.jsx'
import PageHero from '../components/PageHero.jsx'
import ServiceExplorer from '../components/ServiceExplorer.jsx'
import { photos } from '../photos.js'

export default function Services() {
  return (
    <>
      <PageHero
        title="Gestión integral, con un solo interlocutor"
        text="Evaluamos y cotizamos cada trabajo, coordinamos a los especialistas y supervisamos la ejecución."
        photo={photos.services}
        focus="50% 40%"
      />

      <section className="wrap section services" aria-labelledby="services-title">
        <h2 id="services-title" className="section-title"><span>Trabajos disponibles en todo Santiago</span></h2>
        <ServiceExplorer />
      </section>

      <ConsultBanner title="¿Busca algo que no está en la lista?" text="Atendemos trabajos de cualquier índole que requiera su vivienda." label="Hacer una consulta" reason="trabajo" />
    </>
  )
}
