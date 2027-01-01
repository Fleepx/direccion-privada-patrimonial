import BrandMark from './BrandMark.jsx'

export default function Brand() {
  return (
    <span className="brand">
      <BrandMark className="brand-mark" />
      <span className="brand-name">
        <span>Dirección Privada</span>{' '}
        <span>Patrimonial</span>
      </span>
    </span>
  )
}
