import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import WhatsAppLink from '../components/WhatsAppLink.jsx'
import { company, contactReasons, phoneLink, services } from '../content.js'
import { photos, photoSources } from '../photos.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Escriba su nombre.'
  if (values.phone.replace(/\D/g, '').length < 8) errors.phone = 'Escriba un teléfono de al menos 8 dígitos.'
  if (values.email.trim() && !emailPattern.test(values.email.trim())) errors.email = 'Revise el correo. Ejemplo: nombre@correo.cl'
  return errors
}

function Field({ id, label, optional, error, inputRef, ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span> (opcional)</span>}</label>
      <input id={id} name={id} ref={inputRef} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const requested = params.get('motivo')
  const service = services.find((item) => item.id === params.get('servicio'))
  const [values, setValues] = useState({
    reason: contactReasons.some((item) => item.id === requested) ? requested : 'asesoria',
    name: '',
    phone: '',
    email: '',
    message: service ? `Quisiera consultar por ${service.name.toLowerCase()}.` : '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const inputs = { name: useRef(null), phone: useRef(null), email: useRef(null) }
  const doneRef = useRef(null)

  useEffect(() => {
    if (sent) doneRef.current?.focus()
  }, [sent])

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) inputs[firstError].current?.focus()
    else setSent(true)
  }

  return (
    <>
      <PageHero title="Conversemos sobre su propiedad" photo={photos.contact} focus="50% 55%" compact />
      <section className="wrap section">
        <div className="contact">
          <div className="contact-info">
            <img className="contact-image" {...photoSources(photos.facade, [640, 960, 1440])} sizes="(min-width: 1000px) 560px, 1px" alt="" loading="lazy" />
            <WhatsAppLink className="button button-gold" topic={service?.name.toLowerCase()}>Escribir por WhatsApp</WhatsAppLink>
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
              <fieldset>
                <legend>¿En qué le ayudamos?</legend>
                <div className="reasons">
                  {contactReasons.map((item) => (
                    <label key={item.id} className="reason">
                      <input type="radio" name="reason" value={item.id} checked={values.reason === item.id} onChange={update} />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <Field id="name" label="Nombre" autoComplete="name" value={values.name} onChange={update} error={errors.name} inputRef={inputs.name} />
              <div className="field-row">
                <Field id="phone" label="Teléfono" type="tel" autoComplete="tel" value={values.phone} onChange={update} error={errors.phone} inputRef={inputs.phone} />
                <Field id="email" label="Correo" optional type="email" autoComplete="email" value={values.email} onChange={update} error={errors.email} inputRef={inputs.email} />
              </div>
              <div className="field">
                <label htmlFor="message">Mensaje<span> (opcional)</span></label>
                <textarea id="message" name="message" rows="4" value={values.message} onChange={update} />
              </div>
              <button type="submit" className="button button-navy">Enviar solicitud</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
