import { Link } from 'react-router-dom'
import { CalendarCheck, ClipboardText, HouseLine, Siren, UsersThree, Wrench } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { membershipAreas, planNotes, plans, sharedFeatures } from '../content.js'
import { photos, photoSources } from '../photos.js'

const planButtons = { ejecutiva: 'button-navy', patrimonial: 'button-gold' }
const sharedIcons = { report: ClipboardText, plan: CalendarCheck, inspection: HouseLine, repairs: Wrench, coordination: UsersThree, emergencies: Siren }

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
          <ul>
            {sharedFeatures.map((feature) => {
              const Icon = sharedIcons[feature.id]
              return (
                <li key={feature.id}>
                  <Icon size={40} weight="light" aria-hidden="true" />
                  <div>
                    <h3>{feature.name}</h3>
                    <p>{feature.text}</p>
                    {feature.note && <p className="shared-note">{feature.note}</p>}
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </section>

      <section className="on-demand" aria-labelledby="on-demand-title">
        <img className="on-demand-image" {...photoSources(photos.handyman, [640, 960, 1440, 1920, 2560])} sizes="(min-width: 768px) 100vw, 150vw" alt="" loading="lazy" />
        <Reveal className="wrap on-demand-content">
          <h2 id="on-demand-title">¿Necesita un trabajo puntual?</h2>
          <p className="statement">Evaluamos su requerimiento, lo cotizamos, coordinamos a los especialistas y supervisamos el trabajo contratado.</p>
          <p>Sin compromiso mensual.</p>
          <Link to="/contacto?motivo=trabajo" viewTransition className="button button-gold">Pedir cotización</Link>
        </Reveal>
      </section>
    </>
  )
}
