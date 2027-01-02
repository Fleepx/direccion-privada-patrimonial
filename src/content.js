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
  { id: 'garden', photo: 'photo-1600585154340-be6161a56a0c', focus: '50% 60%', focusNarrow: '66% 50%' },
  { id: 'facade', photo: 'photo-1600585154526-990dced4db0d', focus: '50% 62%', focusNarrow: '42% 50%' },
]

export const services = [
  { id: 'systems', photo: 'photo-1606402340339-b8abb706bb3a', name: 'Sistemas y redes', items: ['electricidad', 'gasfitería', 'climatización', 'cámaras CCTV', 'control de acceso', 'ascensores'] },
  { id: 'building', photo: 'photo-1738817628138-b794ed944ed5', name: 'Construcción y acabados', items: ['albañilería', 'carpintería', 'mueblería', 'pintura'] },
  { id: 'exterior', photo: 'photo-1582268611958-ebfd161ef9cf', name: 'Mantenimiento externo', items: ['jardinería', 'riego automático', 'piscina'] },
  { id: 'care', photo: 'photo-1754613389131-ea9b5f234cda', name: 'Soporte y cuidado', items: ['limpieza', 'cerrajería', 'control de plagas', 'fletes y mudanzas'] },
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
  { id: 'report', name: 'Informe de estado de la propiedad', text: 'Al inicio, revisamos todas las instalaciones y le entregamos un informe con su estado y las necesidades detectadas.' },
  { id: 'plan', name: 'Plan anual de mantenimiento preventivo', text: 'Luego, definimos los trabajos preventivos del año y se los presentamos para su aprobación.' },
  { id: 'inspection', name: 'Inspección técnica mensual', text: 'Visitamos la propiedad una vez al mes para verificar que todo funcione correctamente.', highlight: 'una vez al mes' },
  { id: 'repairs', name: 'Reparaciones menores', text: 'Resolvemos las que detectamos en cada inspección. La mano de obra está incluida; los materiales se cobran aparte.', highlight: 'La mano de obra está incluida', note: 'Son trabajos de menos de una hora: cambio de enchufes, interruptores y focos, limpieza de sifones y desagües, ajuste de bisagras, entre otros.' },
  { id: 'coordination', name: 'Coordinación de trabajos', text: 'Coordinamos de inicio a fin los trabajos del plan de mantenimiento y los que usted solicite.' },
  { id: 'emergencies', name: 'Atención de emergencias', text: 'Hacemos la primera visita, evaluamos lo ocurrido y coordinamos los trabajos. Tiempo máximo de respuesta: 2 horas.', highlight: 'Tiempo máximo de respuesta: 2 horas.' },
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
  trabajo: { topic: 'un trabajo en mi propiedad', message: 'Quisiera cotizar un trabajo en mi propiedad.' },
}
