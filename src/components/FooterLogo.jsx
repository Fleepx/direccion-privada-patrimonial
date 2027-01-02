import { useState } from 'react'
import Brand from './Brand.jsx'
import { company } from '../content.js'

export default function FooterLogo() {
  const [isSeal, setIsSeal] = useState(false)
  return (
    <button
      type="button"
      className={`footer-logo${isSeal ? ' is-seal' : ''}`}
      aria-label={`${company.name}: ver el logo en círculo`}
      aria-pressed={isSeal}
      onClick={() => setIsSeal((value) => !value)}
    >
      {isSeal && (
        <svg className="seal-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="98.5" pathLength="1" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="93" pathLength="1" strokeWidth="0.75" />
        </svg>
      )}
      <span className="footer-logo-mark" key={isSeal ? 'seal' : 'plain'}>
        <Brand sizes={isSeal ? '148px' : '(min-width: 640px) 280px, 264px'} />
      </span>
    </button>
  )
}
