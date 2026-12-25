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
  { id: 'residence', photo: 'photo-1728721529009-bfaab6fcc8e6', focus: '50% 58%' },
  { id: 'columns', photo: 'photo-1797723458229-17e5f70e216f', focus: '60% 55%' },
  { id: 'terraces', photo: 'photo-1639321968039-c4ff069cae70', focus: '50% 40%' },
  { id: 'condominium', photo: 'photo-1651804279600-1f8184c1ca7c', focus: '50% 60%', brightness: 0.7 },
  { id: 'villa', photo: 'photo-1658690421808-0a7687463c7a', focus: '50% 70%' },
  { id: 'houses', photo: 'photo-1772693109381-620f0622646b', focus: '50% 60%' },
]

export const services = [
  { id: 'systems', photo: 'photo-1606402340339-b8abb706bb3a', name: 'Sistemas y redes', items: ['electricidad', 'gasfitería', 'climatización', 'cámaras CCTV', 'control de acceso', 'ascensores'] },
  { id: 'building', photo: 'photo-1738817628138-b794ed944ed5', name: 'Construcción y acabados', items: ['albañilería', 'carpintería', 'mueblería', 'pintura'] },
  { id: 'exterior', photo: 'photo-1707189856923-46dd41ea2bdc', crop: 'focalpoint&fp-x=0.5&fp-y=0.72&fp-z=1.35', name: 'Mantenimiento externo', items: ['jardinería', 'riego automático', 'piscina'] },
  { id: 'care', photo: 'photo-1631510390389-c1e4fb20ff31', name: 'Soporte y cuidado', items: ['limpieza', 'cerrajería', 'control de plagas', 'fletes y mudanzas'] },
  { id: 'projects', photo: 'photo-1505798577917-a65157d3320a', name: 'Proyectos especiales', items: ['obras menores', 'reparaciones generales'] },
  { id: 'advice', photo: 'photo-1503387837-b154d5074bd2', name: 'Asesoría', items: ['ingeniería', 'administración', 'compra y venta de materiales y equipos'] },
]

export const plans = [
  { id: 'residencial', name: 'Residencial', summary: 'Cuidado y mantenimiento de su propiedad.', price: 12, size: 'Hasta 200 m² construidos', priority: 'Estándar', supervision: false, suppliers: false },
  { id: 'ejecutivo', name: 'Ejecutivo', summary: 'Administración y gestión integral.', price: 15, size: 'Hasta 200 m² construidos', priority: 'Preferencial', supervision: true, suppliers: true },
  { id: 'patrimonial', name: 'Patrimonial', summary: 'Administración patrimonial exclusiva.', price: 18, size: 'Desde 200 m² construidos', priority: 'Exclusiva', supervision: true, suppliers: true },
]

export const sharedFeatures = [
  'Informe de estado y necesidades detectadas',
  'Plan anual de mantenimiento preventivo',
  'Inspección técnica mensual',
  'Gestión de trabajos',
  'Atención de emergencias',
]

export const values = [
  { name: 'Confianza', text: 'La confianza es el principio de todo con nuestros clientes.' },
  { name: 'Responsabilidad', text: 'Gestionamos cada propiedad con compromiso y profesionalismo.' },
  { name: 'Excelencia', text: 'Buscamos altos estándares en cada servicio y trabajo realizado.' },
  { name: 'Transparencia', text: 'Mantenemos una comunicación clara sobre presupuestos, trabajos y resultados.' },
  { name: 'Compromiso', text: 'Entendemos que cada propiedad requiere atención y cuidado particular.' },
]

export const contactReasons = [
  { id: 'asesoria', label: 'Quiero asesoría' },
  { id: 'trabajo', label: 'Un trabajo puntual' },
  { id: 'residencial', label: 'Plan Residencial' },
  { id: 'ejecutivo', label: 'Plan Ejecutivo' },
  { id: 'patrimonial', label: 'Plan Patrimonial' },
]
