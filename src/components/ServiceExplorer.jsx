import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Hammer, HardHat, Key, Lightning, Ruler, Tree } from '@phosphor-icons/react'
import HouseDrawing from './HouseDrawing.jsx'
import { services } from '../content.js'

const markers = {
  systems: { Icon: Lightning, x: 234, y: 236 },
  building: { Icon: Hammer, x: 401, y: 240 },
  exterior: { Icon: Tree, x: 74, y: 268 },
  care: { Icon: Key, x: 461, y: 373 },
  projects: { Icon: HardHat, x: 566, y: 300 },
  advice: { Icon: Ruler, x: 315, y: 96 },
}

const photoUrl = ({ photo, crop = 'entropy' }, width) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&crop=${crop}&w=${width}&h=${Math.round(width * 0.64)}&q=75`

export default function ServiceExplorer() {
  const [active, setActive] = useState(services[0].id)
  const current = services.find((service) => service.id === active)

  return (
    <div className="explorer">
      <div className="stage">
        <div className="stage-photos" aria-hidden="true">
          {services.map((service) => (
            <img
              key={service.id}
              className={active === service.id ? 'is-active' : undefined}
              src={photoUrl(service, 1400)}
              srcSet={[700, 1000, 1400].map((width) => `${photoUrl(service, width)} ${width}w`).join(', ')}
              sizes="(min-width: 1000px) 700px, 100vw"
              alt=""
            />
          ))}
        </div>
        <p className="stage-name" aria-live="polite">{current.name}</p>
        <div className="stage-house" role="group" aria-label="Partes de la casa">
          <HouseDrawing active={active} />
          {services.map((service) => {
            const { Icon, x, y } = markers[service.id]
            return (
              <button
                key={service.id}
                type="button"
                className="marker"
                style={{ left: `${(x / 680) * 100}%`, top: `${((y - 60) / 420) * 100}%` }}
                aria-label={service.name}
                aria-pressed={active === service.id}
                onClick={() => setActive(service.id)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(service.id)}
              >
                <Icon size={24} aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </div>

      <ul className="service-list">
        {services.map((service) => {
          const { Icon } = markers[service.id]
          return (
            <li key={service.id}>
              <Link
                to={`/contacto?motivo=trabajo&servicio=${service.id}`}
                viewTransition
                className={active === service.id ? 'service is-active' : 'service'}
                onFocus={() => setActive(service.id)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(service.id)}
              >
                <span className="service-icon"><Icon size={24} aria-hidden="true" /></span>
                <span>
                  <span className="service-name">{service.name}</span>
                  <span className="service-items">{service.items.join(', ')}.</span>
                </span>
                <ArrowRight className="service-arrow" size={20} aria-hidden="true" />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
