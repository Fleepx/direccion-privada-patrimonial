import { Link } from 'react-router-dom'
import { ArrowRight, ChatsCircle } from '@phosphor-icons/react'
import Reveal from './Reveal.jsx'
import andes from '../assets/andes.webp'

export default function ConsultBanner({ title, text, label, reason }) {
  return (
    <section className="consult">
      <img className="consult-image" src={andes} alt="" loading="lazy" />
      <Reveal className="wrap consult-row">
        <span className="consult-icon"><ChatsCircle size={40} weight="light" aria-hidden="true" /></span>
        <div className="consult-text">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to={reason ? `/contacto?motivo=${reason}` : '/contacto'} viewTransition className="button button-outline">
            {label}<ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
