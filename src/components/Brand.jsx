import { BlockMark, HouseMark, RoofMark } from './BrandMark.jsx'
import { useLogo } from '../logoVariant.js'

export default function Brand() {
  const logo = useLogo()
  if (logo === 'b') return <HouseMark />
  if (logo === 'c') return <BlockMark />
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
