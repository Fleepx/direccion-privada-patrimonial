import { logos, setLogo, useLogo } from '../logoVariant.js'

export default function LogoSwitch() {
  const current = useLogo()
  return (
    <div className="logo-switch" role="radiogroup" aria-label="Logo" data-current={current}>
      {logos.map((logo) => (
        <label key={logo}>
          <input
            type="radio"
            name="logo"
            value={logo}
            checked={logo === current}
            onChange={() => setLogo(logo)}
            aria-label={`Logo ${logo.toUpperCase()}`}
          />
          <span aria-hidden="true">{logo.toUpperCase()}</span>
        </label>
      ))}
    </div>
  )
}
