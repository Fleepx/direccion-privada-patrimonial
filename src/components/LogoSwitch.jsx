import { toggleLogo, useLogo } from '../logoVariant.js'

export default function LogoSwitch() {
  const logo = useLogo()
  return (
    <button type="button" role="switch" className="logo-switch" aria-checked={logo === 'b'} aria-label="Ver logo B" onClick={toggleLogo}>
      <span aria-hidden="true">A</span>
      <span aria-hidden="true">B</span>
    </button>
  )
}
