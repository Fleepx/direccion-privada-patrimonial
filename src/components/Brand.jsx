import { BlockMark, HouseMark, RoofMark } from './BrandMark.jsx'
import { useLogo } from '../logoVariant.js'

export default function Brand({ sizes = '(min-width: 1000px) 148px, 120px' }) {
  const logo = useLogo()
  if (logo === 'b') return <HouseMark />
  if (logo === 'c') return <BlockMark sizes={sizes} />
  return (
    <span className="brand">
      <RoofMark />
      <span className="brand-name">
        <span>Dirección Privada</span>{' '}
        <span className="brand-accent">Patrimonial</span>
      </span>
    </span>
  )
}
