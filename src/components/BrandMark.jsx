import roofA from '../assets/roof-a.webp'
import roofB from '../assets/roof-b.webp'

const blockRoofs = import.meta.glob('../assets/logo-c/*.webp', { eager: true, query: '?url', import: 'default' })
const blockSrcSet = Object.entries(blockRoofs)
  .map(([path, url]) => `${url} ${path.match(/(\d+)\.webp$/)[1]}w`)
  .join(', ')

export function RoofMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 120 38" aria-hidden="true">
      <image href={roofA} width="120" height="38" preserveAspectRatio="none" />
    </svg>
  )
}

export function HouseMark() {
  return (
    <svg className="brand-house" viewBox="0 0 501.4 314" role="img" aria-label="DP Patrimonial">
      <image href={roofB} width="501.4" height="172.4" preserveAspectRatio="none" />
      <text x="146.9" y="211.2" fontSize="158">DP</text>
      <text x="-4" y="311.2" fontSize="100">Patrimonial</text>
    </svg>
  )
}

export function BlockMark({ sizes }) {
  return (
    <span className="brand-block" role="img" aria-label="Dirección Privada Patrimonial">
      <img srcSet={blockSrcSet} sizes={sizes} alt="" />
      <svg viewBox="0 0 501.4 250.7" aria-hidden="true">
        <text className="brand-white" x="-2" y="156" fontSize="64.84">Dirección Privada</text>
        <text x="-4" y="248" fontSize="100">Patrimonial</text>
      </svg>
    </span>
  )
}
