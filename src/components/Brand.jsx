import { HouseMark, RoofMark } from './BrandMark.jsx'
import { useLogo } from '../logoVariant.js'

export default function Brand() {
  if (useLogo() === 'b') return <HouseMark />
  return (
    <span className="brand">
      <RoofMark />
      <span className="brand-name">
        <span>Dirección Privada</span>{' '}
        <span>Patrimonial</span>
      </span>
    </span>
  )
}
