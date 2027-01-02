import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import { clientTypes, company, contactTopics, phoneLink, services } from '../content.js'
import { photos, photoSources } from '../photos.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const leaveTime = 280
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function validate(values) {
  const errors = {}
  if (values.type === 'company' && !values.company.trim()) errors.company = 'Escriba el nombre de la empresa.'
  if (!values.name.trim()) errors.name = 'Escriba su nombre.'
  if (values.phone.replace(/\D/g, '').length < 8) errors.phone = 'Escriba un teléfono de al menos 8 dígitos.'
  if (!values.email.trim()) errors.email = 'Escriba su correo.'
  else if (!emailPattern.test(values.email.trim())) errors.email = 'Revise el correo. Ejemplo: nombre@correo.cl'
  if (!values.message.trim()) errors.message = 'Cuéntenos qué necesita.'
  return errors
}

function Field({ as: Tag = 'input', id, label, wide, error, inputRef, ...props }) {
  return (
    <div className={wide ? 'field field-wide' : 'field'}>
      <label htmlFor={id}>{label}</label>
      <Tag id={id} name={id} ref={inputRef} required aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const service = services.find((item) => item.id === params.get('servicio'))
  const requested = contactTopics[params.get('motivo')]
  const topic = service?.name.toLowerCase() ?? requested?.topic
  const [values, setValues] = useState({
    type: 'owner',
    company: '',
    name: '',
    phone: '',
    email: '',
    message: service ? `Quisiera consultar por ${service.name.toLowerCase()}.` : requested?.message ?? '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const inputs = { company: useRef(null), name: useRef(null), phone: useRef(null), email: useRef(null), message: useRef(null) }
  const doneRef = useRef(null)
  const [shown, setShown] = useState({ type: 'owner', entering: false })
  const fieldsRef = useRef(null)
  const previousHeight = useRef(null)
  const leaving = shown.type !== values.type
  const isCompany = shown.type === 'company'
  const fieldsClass = ['contact-fields', values.type === 'company' && 'is-company', leaving ? 'is-leaving' : shown.entering && 'is-entering'].filter(Boolean).join(' ')

  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(() => {
      previousHeight.current = fieldsRef.current?.offsetHeight
      setErrors({})
      setShown({ type: values.type, entering: true })
    }, reducedMotion() ? 0 : leaveTime)
    return () => clearTimeout(timer)
  }, [leaving, values.type])

  useLayoutEffect(() => {
    const from = previousHeight.current
    const element = fieldsRef.current
    previousHeight.current = null
    if (!from || !element || reducedMotion()) return
    element.getAnimations().forEach((item) => item.cancel())
    const to = element.offsetHeight
    if (from !== to) {
      element.animate(
        [{ height: `${from}px`, overflowY: 'clip' }, { height: `${to}px`, overflowY: 'clip' }],
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      )
    }
  }, [shown.type])

  useEffect(() => {
    if (!sent) return
    doneRef.current?.focus({ preventScroll: true })
    doneRef.current?.scrollIntoView({ block: 'start' })
  }, [sent])

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    if (leaving) return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) inputs[firstError].current?.focus()
    else {
      setShown({ type: values.type, entering: false })
      setSent(true)
    }
  }

  return (
    <>
      <PageHero title="Conversemos sobre su propiedad" photo={photos.contact} focus="50% 55%" compact />
      <section className="wrap section">
        <div className="contact">
          <div className="contact-info">
            <img className="contact-image" {...photoSources(photos.facade, [640, 960, 1440])} sizes="(min-width: 1000px) 560px, 1px" alt="" loading="lazy" />
            <WhatsAppLink className="button button-gold" topic={topic}>Escribir por WhatsApp</WhatsAppLink>
            <dl>
              <div><dt>Teléfono</dt><dd><a href={phoneLink}>{company.phone}</a></dd></div>
              <div><dt>Correo</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            </dl>
          </div>

          {sent ? (
            <div className="contact-form contact-done" ref={doneRef} tabIndex={-1}>
              <h2>Formulario completo</h2>
              <p>Esta es una maqueta: sus datos no se enviaron. En la versión final, aquí se confirma la solicitud.</p>
              <button type="button" className="button button-navy" onClick={() => setSent(false)}>Volver al formulario</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>
              <div className="contact-type">
                <fieldset>
                  <legend>¿Quién consulta?</legend>
                  <div className="reasons">
                    {clientTypes.map((item) => (
                      <label key={item.id} className="reason">
                        <input type="radio" name="type" value={item.id} checked={values.type === item.id} onChange={update} />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
              <div className={fieldsClass} ref={fieldsRef}>
                <h2 className="field-wide">{isCompany ? 'Datos de la empresa' : 'Datos del propietario'}</h2>
                {isCompany && <Field id="company" label="Nombre de la empresa" autoComplete="organization" value={values.company} onChange={update} error={errors.company} inputRef={inputs.company} />}
                <Field key="name" id="name" label={isCompany ? 'Nombre de contacto' : 'Nombre'} wide={!isCompany} autoComplete="name" value={values.name} onChange={update} error={errors.name} inputRef={inputs.name} />
                <Field key="phone" id="phone" label="Teléfono" type="tel" autoComplete="tel" value={values.phone} onChange={update} error={errors.phone} inputRef={inputs.phone} />
                <Field key="email" id="email" label="Correo" type="email" autoComplete="email" value={values.email} onChange={update} error={errors.email} inputRef={inputs.email} />
                <Field key="message" as="textarea" id="message" label="Mensaje" wide rows="4" value={values.message} onChange={update} error={errors.message} inputRef={inputs.message} />
              </div>
              <button type="submit" className="button button-navy">Enviar solicitud</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
