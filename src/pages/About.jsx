import Brand from '../components/Brand.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { company, founder, values } from '../content.js'
import { photos, photoSources } from '../photos.js'

export default function About() {
  return (
    <>
      <PageHero title="La confianza es el principio de todo" photo={photos.about} focus="50% 62%" />

      <section className="purpose">
        <img className="purpose-image" {...photoSources(photos.hall, [640, 960, 1440, 1920])} sizes="(min-width: 1000px) 75vw, 130vw" alt="Hall de una casa con jardín interior y escalera iluminada" />
        <div className="wrap purpose-content">
          <Reveal className="purpose-body">
            <p className="purpose-line">
              <span>Cuidamos propiedades.</span>{' '}
              <span>Protegemos patrimonio.</span>
            </p>
            <div>
              <h2>Misión</h2>
              <p>Entregar un servicio profesional de administración y mantenimiento residencial, proporcionando soluciones integrales a nuestros clientes.</p>
            </div>
            <div>
              <h2>Visión</h2>
              <p>Ser una empresa referente en gestión y administración residencial personalizada, reconocida por la calidad de servicio, la confianza y el cuidado del patrimonio de nuestros clientes.</p>
            </div>
          </Reveal>
        </div>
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

      <section className="philosophy" aria-labelledby="philosophy-title">
        <Reveal className="wrap section">
          <h2 id="philosophy-title" className="section-title"><span>Nuestra filosofía</span></h2>
          <div className="letter">
            <figure className="letter-photo">
              <img {...photoSources(photos.founder, [640, 960, 1440])} sizes="(min-width: 1000px) 520px, 100vw" alt="Ejecutivo de terno azul, con los brazos cruzados" loading="lazy" />
              <figcaption>Fotografía de referencia</figcaption>
            </figure>
            <article className="letter-sheet">
              <header className="letter-head">
                <Brand />
                <p>{company.city}</p>
              </header>
              <div className="letter-body">
                <p>Estimados clientes:</p>
                <p>Abrir las puertas de un hogar implica mucho más que permitir la ejecución de un trabajo. Significa entregar confianza, tranquilidad y la responsabilidad de cuidar un espacio que representa parte importante de la vida de nuestros clientes.</p>
                <p>Por eso creemos que la confianza no debe ser una promesa, sino un compromiso que se demuestra en cada acción.</p>
                <p>Atentamente,</p>
              </div>
              <footer className="letter-sign">
                <svg className="letter-signature" viewBox="0 0 500 140" aria-hidden="true">
                  <text x="22" y="88">{founder.signature}</text>
                  <path d="M392 87C424 85 456 78 488 64C462 98 270 112 72 126C64 127 66 122 76 120C200 106 330 102 424 105C392 107 356 112 330 119" />
                </svg>
                <p className="letter-name">{founder.name}</p>
                <p>{founder.role}</p>
                <p>{company.name}</p>
              </footer>
            </article>
          </div>
        </Reveal>
      </section>
    </>
  )
}
