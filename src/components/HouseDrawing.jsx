export default function HouseDrawing({ active }) {
  const zone = (id) => (active === id ? 'zone is-active' : 'zone')

  return (
    <svg className="house" viewBox="0 60 680 420" aria-hidden="true">
      <path className="ground" d="M16 420H512M620 420H664" />

      <g className={zone('building')}>
        <path className="glow" d="M380 128H422V420H380Z" />
        <path d="M155 168H475V180H155Z" />
        <path d="M170 180V280M460 180V280" />
        <path d="M160 280H500V291H160Z" />
        <path d="M200 291V420M500 291V420" />
        <path d="M380 420V128H422V420" />
        <path d="M380 152H404M404 128V152M394 152V176M394 176H422M380 200H408M408 176V200M396 200V226M396 226H422M380 250H410M410 226V250M394 250V280M394 291V316M380 316H422M408 316V342M380 342H422M396 342V368M380 368H422M410 368V394M380 394H422M396 394V420" />
        <path d="M190 198H364V270H190ZM248 198V270M306 198V270" />
        <path d="M218 310H364V420M218 310V420M267 310V420M316 310V420" />
      </g>

      <g className={zone('systems')}>
        <path className="glow" d="M190 198H364V270H190ZM218 310H364V420H218Z" />
        <path d="M206 142H262V168H206Z" />
        <circle cx="224" cy="155" r="8" />
        <path d="M240 149H254M240 155H254M240 161H254" />
        <path d="M242 310V334M230 346A12 12 0 0 1 254 346ZM292 310V326M280 338A12 12 0 0 1 304 338Z" />
        <path d="M460 194H470V188L488 194V204L470 200V194" />
        <path d="M182 420V446H346V420M264 446V464" />
        <circle cx="264" cy="446" r="4" />
      </g>

      <g className={zone('care')}>
        <path className="glow" d="M438 326H484V420H438Z" />
        <path d="M438 326H484V420H438Z" />
        <circle cx="474" cy="374" r="3" />
        <path d="M474 384V392M432 416H490" />
        <path d="M448 338H462V400H448Z" />
      </g>

      <g className={zone('exterior')}>
        <path className="glow" d="M74 222C104 222 116 250 110 270C126 290 112 322 86 320C78 328 64 326 58 318C32 320 22 292 38 272C30 248 46 222 74 222Z" />
        <path className="glow glow-water" d="M512 432C521 426 530 426 539 432S557 438 566 432S584 426 593 432S611 438 620 432V456H512Z" />
        <path d="M74 420V304M74 362L98 338M74 344L54 324" />
        <path d="M74 222C104 222 116 250 110 270C126 290 112 322 86 320C78 328 64 326 58 318C32 320 22 292 38 272C30 248 46 222 74 222Z" />
        <path d="M112 420C112 404 128 398 138 406C148 396 168 402 168 420" />
        <path d="M20 420C20 408 36 404 44 412" />
        <path d="M512 420V456H620V420" />
        <path d="M512 432C521 426 530 426 539 432S557 438 566 432S584 426 593 432S611 438 620 432" />
      </g>

      <g className={zone('projects')}>
        <path className="glow" d="M500 300H626V312H610V420H500Z" />
        <path strokeDasharray="7 6" d="M500 300H626M500 312H626M610 312V420M524 300V288M548 300V288M572 300V288M596 300V288" />
      </g>

      <g className={zone('advice')}>
        <path d="M155 96H475M155 88V104M475 88V104M155 112V158M475 112V158" />
        <path d="M652 168V420M644 168H660M644 420H660M488 168H636" />
      </g>
    </svg>
  )
}
