export const company = {
  name: 'Dirección Privada Patrimonial',
  legalName: 'Dirección Privada Patrimonial SpA',
  taxId: '00.000.000-0',
  email: 'contacto@dppatrimonial.cl',
  phone: '+56 9 0000 0000',
  whatsapp: '56968784368',
  address: 'Avenida Principal 1000, oficina 100',
  city: 'Santiago, Chile',
  hours: 'Lunes a viernes, 9:00 a 18:00',
}

export const founder = {
  signature: 'Esteban Aguirre',
  name: 'Esteban Aguirre',
  role: 'Gerente general y fundador',
}

export const membershipAreas = ['Las Condes', 'Vitacura', 'Lo Barnechea', 'La Reina', 'Colina/Chicureo']

export const phoneLink = `tel:${company.phone.replace(/\s/g, '')}`

export const whatsappLink = (topic = 'mi propiedad') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hola, quisiera hacer una consulta sobre ${topic}.`)}`

export const navigation = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/membresias', label: 'Membresías' },
  { to: '/nuestra-empresa', label: 'Nuestra empresa' },
]

export const heroPhotos = [
  { id: 'residence', photo: 'photo-1728721529009-bfaab6fcc8e6', focus: '50% 58%', focusNarrow: '62% 50%' },
  { id: 'stone', photo: 'photo-1757359056339-22968344cce6', focus: '50% 45%', focusNarrow: '58% 50%' },
  { id: 'terrace', photo: 'photo-1728722104881-773da8f4b7ea', focus: '50% 45%', focusNarrow: '72% 50%' },
  { id: 'corner', photo: 'photo-1728721934633-b4195a825581', focus: '50% 50%', focusNarrow: '68% 50%' },
]

export const services = [
  { id: 'systems', photo: 'photo-1606402340339-b8abb706bb3a', name: 'Sistemas y redes', items: ['electricidad', 'gasfitería', 'climatización', 'cámaras CCTV', 'control de acceso', 'ascensores'] },
  { id: 'building', photo: 'photo-1738817628138-b794ed944ed5', name: 'Construcción y acabados', items: ['albañilería', 'carpintería', 'mueblería', 'pintura'] },
  { id: 'exterior', photo: 'photo-1707189856923-46dd41ea2bdc', crop: 'focalpoint&fp-x=0.5&fp-y=0.72&fp-z=1.35', name: 'Mantenimiento externo', items: ['jardinería', 'riego automático', 'piscina'] },
  { id: 'care', photo: 'photo-1631510390389-c1e4fb20ff31', name: 'Soporte y cuidado', items: ['limpieza', 'cerrajería', 'control de plagas', 'fletes y mudanzas'] },
  { id: 'projects', photo: 'photo-1505798577917-a65157d3320a', name: 'Proyectos especiales', items: ['obras menores', 'reparaciones generales'] },
]

export const plans = [
  { id: 'ejecutiva', name: 'Membresía Ejecutiva', summary: 'Administración y gestión integral.', price: 15, size: 'Hasta 200 m² útiles construidos', supervision: '2 horas mensuales', priority: 'Preferencial' },
  { id: 'patrimonial', name: 'Membresía Patrimonial', summary: 'Administración patrimonial exclusiva.', price: 18, size: 'De 201 a 300 m² útiles construidos', sizeNote: 'Desde 301 m², requiere evaluación', supervision: '4 horas mensuales', priority: 'Exclusiva' },
]

export const planNotes = [
  { name: 'Supervisión de trabajos', text: 'Los trabajos del plan de mantenimiento siempre se supervisan. En los demás, usted decide cuáles supervisar con sus horas del mes, que no son acumulables. Hora adicional: $60.000 + IVA.' },
  { name: 'Prioridad de atención', text: 'De lunes a viernes, de 9:00 a 18:00.' },
]

export const sharedFeatures = [
  { id: 'report', name: 'Informe de estado y necesidades detectadas', text: 'Al inicio, realizamos un levantamiento de toda la infraestructura operativa de la propiedad.' },
  { id: 'plan', name: 'Plan anual de mantenimiento preventivo', text: 'Definimos el plan de su propiedad y gestionamos su ejecución, previa aprobación suya.' },
  { id: 'inspection', name: 'Inspección técnica mensual', text: 'Una visita al mes para verificar que toda la infraestructura funcione correctamente.' },
  { id: 'repairs', name: 'Reparaciones menores', text: 'Resolvemos las que se detecten en cada inspección. Incluye la mano de obra, no los materiales.', note: 'Trabajos de menos de una hora: cambio de enchufes, interruptores y focos, limpieza de sifones y desagües, ajuste de bisagras, entre otros.' },
  { id: 'coordination', name: 'Coordinación y gestión de trabajos', text: 'Gestionamos de inicio a fin los trabajos del plan de mantenimiento y los que usted solicite.' },
  { id: 'emergencies', name: 'Atención de emergencias', text: 'Somos la primera visita, con un tiempo máximo de respuesta de 2 horas. Evaluamos la situación y coordinamos los trabajos.' },
]

export const values = [
  { name: 'Confianza', text: 'La confianza es el principio de todo con nuestros clientes.' },
  { name: 'Responsabilidad', text: 'Gestionamos cada propiedad con compromiso y profesionalismo.' },
  { name: 'Excelencia', text: 'Buscamos altos estándares en cada servicio y trabajo realizado.' },
  { name: 'Transparencia', text: 'Mantenemos una comunicación clara sobre presupuestos, trabajos y resultados.' },
  { name: 'Compromiso', text: 'Entendemos que cada propiedad requiere atención y cuidado particular.' },
]

export const clientTypes = [
  { id: 'owner', label: 'Propietario' },
  { id: 'company', label: 'Empresa' },
]

export const contactTopics = {
  ejecutiva: { topic: 'la Membresía Ejecutiva', message: 'Quisiera solicitar la Membresía Ejecutiva.' },
  patrimonial: { topic: 'la Membresía Patrimonial', message: 'Quisiera solicitar la Membresía Patrimonial.' },
  trabajo: { topic: 'un trabajo puntual', message: 'Quisiera cotizar un trabajo puntual.' },
}
