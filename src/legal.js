import { company } from './content.js'

export const terms = {
  title: 'Términos y condiciones',
  sections: [
    { title: 'Quiénes somos', text: `Este sitio pertenece a ${company.legalName}, RUT ${company.taxId}, con domicilio en ${company.address}, ${company.city}.` },
    { title: 'Uso del sitio', text: 'La información publicada describe nuestros servicios y membresías. Enviar una solicitud no obliga a contratar.' },
    { title: 'Precios', text: 'Los valores de las membresías se expresan en UF más IVA. Los trabajos específicos se cotizan de forma individual y se realizan una vez aprobado el presupuesto.' },
    { title: 'Contratación', text: 'Las condiciones de cada servicio, su duración y su término quedan establecidas en el contrato que firma el propietario.' },
    { title: 'Contenido', text: 'Los textos, la marca y el diseño de este sitio no pueden reproducirse sin autorización.' },
    { title: 'Ley aplicable', text: 'Estos términos se rigen por las leyes de la República de Chile.' },
  ],
}

export const privacy = {
  title: 'Política de privacidad',
  sections: [
    { title: 'Datos que solicitamos', text: 'En el formulario de contacto pedimos su nombre, teléfono, correo y mensaje. Si consulta por una empresa, también pedimos el nombre de la empresa.' },
    { title: 'Para qué los usamos', text: 'Usamos sus datos solo para responder su solicitud y preparar una propuesta. No los vendemos.' },
    { title: 'Quién puede verlos', text: 'Acceden a ellos nuestro equipo y, si usted aprueba un trabajo, los especialistas que deban realizarlo.' },
    { title: 'Cuánto tiempo los guardamos', text: 'Los conservamos mientras sean necesarios para atenderle o cumplir obligaciones legales.' },
    { title: 'Sus derechos', text: `Puede pedir acceso, corrección o eliminación de sus datos escribiendo a ${company.email}.` },
  ],
}
