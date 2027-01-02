import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { membershipAreas, planNotes, plans, sharedFeatures } from '../content.js'
import { photos, photoSources } from '../photos.js'

const planButtons = { ejecutiva: 'button-navy', patrimonial: 'button-gold' }
const sharedButtons = { ejecutiva: 'button-outline', patrimonial: 'button-gold' }

const sharedGroups = [sharedFeatures.slice(0, 2), sharedFeatures.slice(2, 4), sharedFeatures.slice(4)]

function FeatureText({ text, highlight }) {
  if (!highlight) return <p>{text}</p>
  const [before, after] = text.split(highlight)
  return <p>{before}<strong>{highlight}</strong>{after}</p>
}

export default function Memberships() {
  return (
    <>
      <PageHero
        title="Su propiedad, siempre en buenas manos"
        text="Mediante una cuota mensual, inspeccionamos, coordinamos y gestionamos el mantenimiento de su propiedad."
        photo={photos.memberships}
        focus="50% 62%"
      />

      <section className="wrap coverage" aria-label="Comunas">
        <p>Membresías disponibles en las comunas de</p>
        <ul>
          {membershipAreas.map((area) => <li key={area}>{area}</li>)}
        </ul>
      </section>

      <section className="wrap section" aria-label="Membresías">
        <div className="plans">
          {plans.map((plan) => (
            <article key={plan.id} className={`plan plan-${plan.id}`}>
              <h2>{plan.name}</h2>
              <p className="plan-size">{plan.size}</p>
              <p className="plan-summary">{plan.summary}</p>
              <p className="plan-price"><strong>{plan.price} UF</strong> al mes + IVA</p>
              <p className="plan-extra">{plan.sizeNote}</p>
              <dl>
                <div><dt>Supervisión de trabajos</dt><dd>{plan.supervision}</dd></div>
                <div><dt>Prioridad de atención</dt><dd>{plan.priority}</dd></div>
              </dl>
              <Link to={`/contacto?motivo=${plan.id}`} viewTransition className={`button ${planButtons[plan.id]}`}>
                Solicitar<span className="sr-only"> {plan.name}</span>
              </Link>
            </article>
          ))}
        </div>
        <dl className="plan-notes">
          {planNotes.map((note) => <div key={note.name}><dt>{note.name}</dt><dd>{note.text}</dd></div>)}
        </dl>
      </section>

      <section className="shared" aria-labelledby="shared-title">
        <Reveal className="wrap shared-grid">
          <h2 id="shared-title" className="section-title"><span>Ambas membresías incluyen</span></h2>
          <div className="shared-groups">
            {sharedGroups.map((group) => (
              <ul key={group[0].id}>
                {group.map((feature) => (
                  <li key={feature.id}>
                    <h3>{feature.name}</h3>
                    <FeatureText {...feature} />
                    {feature.note && <p className="shared-note">{feature.note}</p>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="shared-actions">
            {plans.map((plan) => (
              <Link key={plan.id} to={`/contacto?motivo=${plan.id}`} viewTransition className={`button ${sharedButtons[plan.id]}`}>
                Solicitar {plan.name.replace('Membresía ', '')}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="on-demand" aria-labelledby="on-demand-title">
        <img className="on-demand-image" {...photoSources(photos.handyman, [640, 960, 1440, 1920, 2560])} sizes="(min-width: 768px) 100vw, 150vw" alt="" loading="lazy" />
        <Reveal className="wrap on-demand-content">
          <h2 id="on-demand-title">¿Necesita encargar un trabajo?</h2>
          <p className="statement">Por pequeño que sea, lo evaluamos, lo cotizamos, coordinamos al especialista y supervisamos el trabajo.</p>
          <p>Sin compromiso mensual.</p>
          <Link to="/contacto?motivo=trabajo" viewTransition className="button button-gold">Pedir cotización</Link>
        </Reveal>
      </section>
    </>
  )
}
