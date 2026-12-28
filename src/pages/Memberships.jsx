import { Link } from 'react-router-dom'
import { CalendarCheck, ClipboardText, HouseLine, Siren, Toolbox } from '@phosphor-icons/react'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import { membershipAreas, plans, sharedFeatures } from '../content.js'
import { photos } from '../photos.js'

const planButtons = { residencial: 'button-navy', ejecutivo: 'button-gold', patrimonial: 'button-outline' }
const sharedIcons = [ClipboardText, CalendarCheck, HouseLine, Toolbox, Siren]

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
        <p>Los <Link to="#trabajos-puntuales">trabajos puntuales</Link> se realizan en todo Santiago.</p>
      </section>

      <section className="wrap section plans" aria-label="Planes de membresía">
        {plans.map((plan) => (
          <article key={plan.id} className={`plan plan-${plan.id}`}>
            <h2>{plan.name}</h2>
            {plan.badge && <p className="plan-badge">{plan.badge}</p>}
            <p className="plan-summary">{plan.summary}</p>
            <p className="plan-price"><strong>{plan.price} UF</strong> al mes + IVA</p>
            <dl>
              <div><dt>Propiedad</dt><dd>{plan.size}</dd></div>
              <div><dt>Prioridad de atención</dt><dd>{plan.priority}</dd></div>
              <div><dt>Supervisión de trabajos</dt><dd>{plan.supervision ? 'Incluida' : 'No incluida'}</dd></div>
              <div><dt>Coordinación de proveedores externos</dt><dd>{plan.suppliers ? 'Incluida' : 'No incluida'}</dd></div>
            </dl>
            <Link to={`/contacto?motivo=${plan.id}`} viewTransition className={`button ${planButtons[plan.id]}`}>
              Solicitar<span className="sr-only"> plan {plan.name}</span>
            </Link>
          </article>
        ))}
      </section>

      <section className="shared" aria-labelledby="shared-title">
        <Reveal className="wrap shared-grid">
          <h2 id="shared-title" className="section-title"><span>Los tres planes incluyen</span></h2>
          <ul>
            {sharedFeatures.map((feature, index) => {
              const Icon = sharedIcons[index]
              return <li key={feature}><Icon size={36} weight="light" aria-hidden="true" />{feature}</li>
            })}
          </ul>
        </Reveal>
      </section>

      <Reveal as="section" id="trabajos-puntuales" className="wrap section on-demand" aria-labelledby="on-demand-title">
        <h2 id="on-demand-title" className="section-title"><span>¿Necesita un trabajo puntual?</span></h2>
        <p className="statement">Evaluamos su requerimiento, lo cotizamos, coordinamos a los especialistas y supervisamos el trabajo contratado.</p>
        <p>En cualquier comuna de Santiago y sin compromiso mensual.</p>
        <Link to="/contacto?motivo=trabajo" viewTransition className="button button-navy">Pedir cotización</Link>
      </Reveal>
    </>
  )
}
