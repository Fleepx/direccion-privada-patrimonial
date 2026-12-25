import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { values } from '../content.js'
import { photos, photoSources } from '../photos.js'

export default function About() {
  return (
    <>
      <PageHero title="La confianza es el principio de todo" photo={photos.about} focus="50% 62%" />

      <section className="wrap grid section about">
        <div className="span-7 about-text">
          <p>Abrir las puertas de un hogar implica mucho más que permitir la ejecución de un trabajo. Significa entregar confianza, tranquilidad y la responsabilidad de cuidar un espacio que representa parte importante de la vida de nuestros clientes.</p>
          <p className="statement">Por eso creemos que la confianza no debe ser una promesa, sino un compromiso que se demuestra en cada acción.</p>
        </div>
        <img className="span-5" {...photoSources(photos.interior, [640, 960, 1440])} sizes="(min-width: 1000px) 640px, 120vw" alt="Sala de estar iluminada, con vista a la ciudad al anochecer" />
      </section>

      <section className="purpose">
        <Reveal className="wrap section purpose-content">
          <div className="purpose-image"><img {...photoSources(photos.doorway, [640, 960, 1440])} sizes="(min-width: 1000px) 560px, 100vw" alt="Puerta de una casa iluminada por un farol en la noche" loading="lazy" /></div>
          <div className="purpose-body">
            <p className="purpose-line">
              <span>Cuidamos propiedades.</span>{' '}
              <span>Protegemos patrimonio.</span>
            </p>
            <div className="purpose-text">
              <div>
                <h2>Misión</h2>
                <p>Entregar un servicio profesional de administración y mantenimiento residencial, proporcionando soluciones integrales a nuestros clientes.</p>
              </div>
              <div>
                <h2>Visión</h2>
                <p>Ser una empresa referente en gestión y administración residencial personalizada, reconocida por la calidad de servicio, la confianza y el cuidado del patrimonio de nuestros clientes.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal as="section" className="wrap section" aria-labelledby="values-title">
        <h2 id="values-title" className="section-title"><span>Nuestros valores</span></h2>
        <ul className="values">
          {values.map((value, index) => (
            <li key={value.name} className={index === 0 ? 'value value-main' : 'value'}>
              {index === 0 && (
                <img {...photoSources(photos.key, [640, 960, 1440])} sizes="(min-width: 1000px) 560px, 100vw" alt="" loading="lazy" />
              )}
              <h3>{value.name}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  )
}
