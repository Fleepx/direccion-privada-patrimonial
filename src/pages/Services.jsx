import ConsultBanner from '../components/ConsultBanner.jsx'
import PageHero from '../components/PageHero.jsx'
import ServiceExplorer from '../components/ServiceExplorer.jsx'
import { photos } from '../photos.js'

export default function Services() {
  return (
    <>
      <PageHero
        title="Gestión integral, con un solo interlocutor"
        text="Desde el mantenimiento preventivo hasta la ejecución de proyectos y reparaciones, con responsabilidad, organización y atención al detalle."
        photo={photos.services}
        focus="50% 40%"
      />

      <section className="wrap section" aria-label="Categorías de servicios">
        <ServiceExplorer />
      </section>

      <ConsultBanner title="¿Busca algo que no está en la lista?" text="Atendemos trabajos de cualquier índole que requiera su vivienda." label="Hacer una consulta" reason="trabajo" />
    </>
  )
}
