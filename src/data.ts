export const contact = {
  phone: '956 365 300',
  phoneHref: 'tel:+34956365300',
  phoneAlt: '956 385 308',
  email: 'info@cohebu.com',
  emergencies: [
    { label: '607 469 960', href: 'tel:+34607469960' },
    { label: '607 469 120', href: 'tel:+34607469120' },
  ],
  clients: 'https://usr20200328.ebroker.es/clientes/login',
  pay: 'https://cohebu.com/formulario-tpv/',
  cyber: 'https://packciber.centribal.com/',
  collaborate: 'https://cohebu.com/colaborar/',
  about: 'https://cohebu.com/que-es-una-correduria-de-seguros/',
  news: 'https://cohebu.com/noticias/',
  companies: 'https://cohebu.com/companias/',
  docs: 'https://cohebu.com/documentos/',
  dictionary: 'https://cohebu.com/diccionario/',
  faq: 'https://cohebu.com/preguntas-frecuentes/',
  legal: 'https://cohebu.com/aviso-legal/',
  privacy: 'https://cohebu.com/declaracion-de-privacidad-ue/',
  cookies: 'https://cohebu.com/politica-de-cookies-ue/',
  transparency: 'https://cohebu.com/politica-de-transparencia/',
}

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/cohebu.correduriadeseguros/' },
  { label: 'Instagram', href: 'https://www.instagram.com/cohebuseguros/' },
  { label: 'X', href: 'https://twitter.com/COHEBUSeguros' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCw9eQERhRTzSL7mr37iLw-w' },
  { label: 'LinkedIn', href: 'https://es.linkedin.com/company/cohebu-corredur%C3%ADa-de-seguros' },
]

export type Scene = {
  id: string
  index: string
  group: string
  title: string
  line: string
  text: string
  facts: string[]
  image: string
  href: string
}

export const scenes: Scene[] = [
  {
    id: 'coche',
    index: '01',
    group: 'Auto',
    title: 'Coche',
    line: 'No importa cómo lo utilices',
    text: 'Acuerdos con las compañías más sólidas para ofrecerte cobertura real. En auto, el precio no lo es todo: a menudo baja porque se recortan garantías. Si no tienes claro qué te conviene, te orientamos.',
    facts: ['Responsabilidad civil de circulación', 'Coberturas a medida', 'Cálculo en 2 minutos'],
    image: '/scenes/scene-coche.jpg',
    href: 'https://cohebu.com/seguros-de-coche/',
  },
  {
    id: 'moto',
    index: '02',
    group: 'Auto',
    title: 'Moto',
    line: 'Tú pones los límites',
    text: 'Todo propietario está obligado a cubrir los daños a terceros. Trabajamos seguros específicos de moto, con coberturas adaptadas a cómo la usas.',
    facts: ['Obligatorio por ley', 'Coberturas de moto', 'Cotización directa'],
    image: '/scenes/scene-moto.jpg',
    href: 'https://cohebu.com/seguros-de-moto/',
  },
  {
    id: 'hogar',
    index: '03',
    group: 'Patrimonial',
    title: 'Hogar',
    line: 'Como en casa, en ningún sitio',
    text: 'Para propietario o inquilino, vivienda habitual, secundaria o alquilada. Bienes a valor de nuevo, capital que se actualiza cada año y pago fraccionado.',
    facts: ['Valor de nuevo', 'Capital actualizado', 'Descuentos por protección'],
    image: '/scenes/scene-hogar.jpg',
    href: 'https://cohebu.com/seguros-de-hogar/',
  },
  {
    id: 'salud',
    index: '04',
    group: 'Personal',
    title: 'Salud',
    line: 'Tus consultas, también desde casa',
    text: 'Un plan de salud integral: medicina primaria, especialistas, diagnóstico, tratamientos, hospitalización y el resto de servicios para ti y tu familia.',
    facts: ['Cuadro de especialistas', 'Hospitalización', 'Cobertura familiar'],
    image: '/scenes/scene-salud.jpg',
    href: 'https://cohebu.com/seguros-de-salud/',
  },
  {
    id: 'vida',
    index: '05',
    group: 'Personal',
    title: 'Vida',
    line: 'Lo que más te importa',
    text: 'Protegemos a las personas que dependen de ti. Diseñamos el capital y las garantías según tu momento, no según un paquete cerrado.',
    facts: ['Capital a medida', 'Protección familiar', 'Asesoramiento directo'],
    image: '/scenes/scene-vida.jpg',
    href: 'https://cohebu.com/seguro-de-vida/',
  },
  {
    id: 'decesos',
    index: '06',
    group: 'Personal',
    title: 'Decesos',
    line: 'Siempre la tranquilidad',
    text: 'Cubre los gastos y los trámites del servicio de sepelio, sea cual sea la causa, con el límite del capital asegurado según el lugar de residencia.',
    facts: ['Gastos de sepelio', 'Trámites incluidos', 'Capital según residencia'],
    image: '/scenes/scene-calma.jpg',
    href: 'https://cohebu.com/seguros-de-decesos/',
  },
  {
    id: 'viaje',
    index: '07',
    group: 'Exclusivo',
    title: 'Viaje',
    line: 'Planea, escapa, disfruta',
    text: 'Un accidente, una enfermedad o la pérdida del equipaje cambian el viaje. Hay opciones según el destino y una tarifa plana anual si viajas a menudo.',
    facts: ['Asistencia en destino', 'Equipaje', 'Tarifa plana anual'],
    image: '/scenes/scene-viaje.jpg',
    href: 'https://cohebu.com/seguro-de-viajes/',
  },
  {
    id: 'empresas',
    index: '08',
    group: 'Empresas',
    title: 'Empresas',
    line: 'A la medida de tu negocio',
    text: 'Multirriesgo flexible: las garantías de siempre y coberturas extra para el riesgo real de tu empresa. Analizamos el negocio y ajustamos la póliza.',
    facts: ['Multirriesgo', 'Responsabilidad civil', 'Ciber y D&O'],
    image: '/scenes/scene-empresa.jpg',
    href: 'https://cohebu.com/seguros-multirriesgo-empresas/',
  },
]

export type Product = {
  title: string
  line: string
  href: string
  image: string
}

export const catalog: { title: string; items: Product[] }[] = [
  {
    title: 'Auto',
    items: [
      { title: 'Coche', line: 'Seguridad también al volante', href: 'https://cohebu.com/seguros-de-coche/', image: '/scenes/cat-coche.jpg' },
      { title: 'Moto', line: 'Tú pones los límites', href: 'https://cohebu.com/seguros-de-moto/', image: '/scenes/cat-moto.jpg' },
      { title: 'Por días', line: 'Tu seguro temporal, en 5 minutos', href: 'https://cohebu.com/seguros-por-dias/', image: '/scenes/scene-dias.jpg' },
      { title: 'Camiones', line: 'Cobertura para el vehículo de trabajo', href: 'https://cohebu.com/seguros-de-camiones/', image: '/scenes/scene-camiones.jpg' },
      { title: 'Vehículos eléctricos', line: 'Protección pensada para el eléctrico', href: 'https://cohebu.com/seguros-para-vehiculos-electricos/', image: '/scenes/scene-electrico.jpg' },
    ],
  },
  {
    title: 'Patrimoniales',
    items: [
      { title: 'Hogar', line: 'Como en casa, en ningún sitio', href: 'https://cohebu.com/seguros-de-hogar/', image: '/scenes/cat-hogar.jpg' },
      { title: 'Comercio', line: 'Tu negocio, cubierto sin rodeos', href: 'https://cohebu.com/seguros-de-comercio/', image: '/scenes/scene-comercio.jpg' },
      { title: 'Comunidades', line: 'El edificio, en orden', href: 'https://cohebu.com/seguros-de-comunidades/', image: '/scenes/scene-comunidades.jpg' },
      { title: 'Casas de madera', line: 'Construcción singular, póliza específica', href: 'https://cohebu.com/seguros-de-casas-de-madera/', image: '/scenes/scene-madera.jpg' },
    ],
  },
  {
    title: 'Personales',
    items: [
      { title: 'Decesos', line: 'Siempre la tranquilidad', href: 'https://cohebu.com/seguros-de-decesos/', image: '/scenes/cat-decesos.jpg' },
      { title: 'Vida', line: 'Asegurar lo que más importa', href: 'https://cohebu.com/seguro-de-vida/', image: '/scenes/cat-vida.jpg' },
      { title: 'Salud', line: 'Un plan integral para la familia', href: 'https://cohebu.com/seguros-de-salud/', image: '/scenes/cat-salud.jpg' },
      { title: 'Dependencia', line: 'Apoyo cuando la autonomía cambia', href: 'https://cohebu.com/seguro-de-dependencia/', image: '/scenes/scene-dependencia.jpg' },
    ],
  },
  {
    title: 'Empresas',
    items: [
      { title: 'Multirriesgo', line: 'La póliza, a la medida exacta', href: 'https://cohebu.com/seguros-multirriesgo-empresas/', image: '/scenes/cat-empresa.jpg' },
      { title: 'Responsabilidad civil', line: 'Frente a daños a terceros', href: 'https://cohebu.com/seguros-de-responsabilidad-civil/', image: '/scenes/scene-rc.jpg' },
      { title: 'Convenio y accidentes', line: 'Lo que exige el convenio colectivo', href: 'https://cohebu.com/seguro-de-convenio-colectivo-o-accidentes/', image: '/scenes/scene-convenio.jpg' },
      { title: 'D&O', line: 'Administradores y directores', href: 'https://cohebu.com/seguros-de-responsabilidad-civil-para-administradores-y-directores-do/', image: '/scenes/scene-do.jpg' },
      { title: 'Ciber protección', line: 'El riesgo digital, cubierto', href: 'https://cohebu.com/ciber-proteccion/', image: '/scenes/scene-ciber.jpg' },
    ],
  },
  {
    title: 'Mascotas',
    items: [
      { title: 'Mascotas', line: 'Uno más de la familia', href: 'https://cohebu.com/seguros-de-mascotas/', image: '/scenes/scene-mascotas.jpg' },
    ],
  },
  {
    title: 'Exclusivos',
    items: [
      { title: 'Viaje', line: 'Planea, escapa, disfruta', href: 'https://cohebu.com/seguro-de-viajes/', image: '/scenes/cat-viaje.jpg' },
      { title: 'Defensa jurídica', line: 'Alguien de tu lado si hay conflicto', href: 'https://cohebu.com/seguros-de-defensa-juridica/', image: '/scenes/scene-juridica.jpg' },
      { title: 'Embarcaciones', line: 'El barco, también asegurado', href: 'https://cohebu.com/seguros-de-embarcaciones/', image: '/scenes/scene-mar.jpg' },
      { title: 'Objetos de arte', line: 'Piezas que no admite un hogar estándar', href: 'https://cohebu.com/seguros-de-objetos-de-arte/', image: '/scenes/scene-arte.jpg' },
      { title: 'Hermandades', line: 'Asociaciones y congregaciones', href: 'https://cohebu.com/seguros-de-hermandades-asociaciones-y-congregaciones/', image: '/scenes/scene-hermandad.jpg' },
    ],
  },
]

export const services = [
  { title: 'Asistencia telefónica', text: 'Mediadores reales al otro lado, no un contestador.', href: '#companias' },
  { title: 'Pago online', text: 'Recibos y trámites sin desplazarte.', href: contact.pay },
  { title: 'Toda tu documentación', text: 'Pólizas, recibos y certificados en el área de clientes.', href: contact.clients },
  { title: 'Test de ciberseguridad', text: 'Mide tu exposición digital antes de contratar ciber.', href: contact.cyber },
  { title: 'COHEB_IA', text: 'Asistente virtual para ir más rápido, con personas detrás.', href: 'https://cohebu.com/noticias/cohebu-mediadores-de-seguros-lanza-coheb_ia-un-asistente-virtual-para-ofrecer-un-servicio-mas-agil-a-sus-clientes/' },
]

export const aboutFacts = [
  { num: '1999', label: 'En marcha desde Sanlúcar de Barrameda' },
  { num: '+20', label: 'Profesionales en formación continua' },
  { num: '7', label: 'Oficinas en Cádiz y Sevilla' },
  { num: '2 min', label: 'Para calcular el seguro más habitual' },
]

export const aboutPoints = [
  { title: 'Independientes', text: 'El corredor trabaja para ti y compara varias compañías. El agente representa a una sola.' },
  { title: 'Acuerdos preferentes', text: 'Volumen y trayectoria para negociar precio, servicios y productos que no están en el lineal.' },
  { title: 'A la medida', text: 'Buscamos la póliza que encaja. A partir del segundo seguro, descuentos especiales.' },
  { title: 'Oficina y online', text: 'Calcula desde casa o ven a vernos. El acompañamiento no cambia de canal.' },
]

export const faqs = [
  {
    q: '¿Qué es una correduría de seguros?',
    a: 'Un equipo de expertos que intermedia entre tú y las aseguradoras para conseguir mejores condiciones. Cubre el vacío que deja la compañía: atención personalizada y contacto durante toda la vida de la póliza.',
  },
  {
    q: '¿Qué puede hacer COHEBU por mí?',
    a: 'Llevamos desde 1999, con sede en Sanlúcar de Barrameda. Más de 20 profesionales buscan el producto adecuado y lo defienden frente a la compañía, también cuando hay un siniestro.',
  },
  {
    q: '¿Corredor o agente?',
    a: 'El corredor es independiente: trabaja para el cliente y compara varias compañías. El agente comercializa los seguros de la aseguradora a la que representa.',
  },
  {
    q: '¿Es más cara una correduría?',
    a: 'Los acuerdos preferentes permiten precio y condiciones, y hay descuentos a partir del segundo seguro. En coche, desconfía de la prima que baja solo porque se han recortado coberturas: te decimos dónde está el recorte.',
  },
  {
    q: '¿Online o en oficina?',
    a: 'Las dos. Puedes calcular, pagar y consultar documentación online, o pasar por cualquiera de las siete oficinas. Las corredurías online reguladas asesoran en remoto; aquí además hay mostrador.',
  },
]

export const offices = [
  {
    id: 'vcentenario',
    name: 'V Centenario',
    city: 'Sanlúcar de Barrameda',
    address: 'Av. Quinto Centenario, Local 3, 11540 Sanlúcar de Barrameda, Cádiz',
    phones: ['956 38 53 08', '956 36 53 00', '635 72 37 33'],
    email: 'info@cohebu.com',
    hours: 'L–V 09:30–13:30 · 16:30–19:30',
    hoursAlt: 'También 09:00–14:00 · 17:00–20:00',
    closed: 'S y D cerrados',
    image: '/assets/office-vcentenario.webp',
  },
  {
    id: 'bonanza',
    name: 'Bonanza',
    city: 'Sanlúcar de Barrameda',
    address: 'Av. de Huelva, Local 1, 11540 Bonanza, Cádiz',
    phones: ['956 36 59 26', '956 36 53 00', '663 94 42 49'],
    email: 'bonanza@cohebu.com',
    hours: 'L–V 09:30–13:30 · 16:30–19:30',
    hoursAlt: 'También 09:00–14:00 · 17:00–20:00',
    closed: 'S y D cerrados',
    image: '/assets/office-bonanza.webp',
  },
  {
    id: 'cabonoval',
    name: 'Cabo Noval',
    city: 'Sanlúcar de Barrameda',
    address: 'Av. Cabo Noval, 27, 11540 Sanlúcar de Barrameda, Cádiz',
    phones: ['956 86 01 01', '693 79 31 24'],
    email: 'cabonoval@cohebu.com',
    hours: 'L–V 09:00–14:00',
    hoursAlt: 'Lunes también 17:00–20:00',
    closed: 'S y D cerrados',
    image: '/assets/office-cabonoval.webp',
  },
  {
    id: 'puerto',
    name: 'Pto. Sta. María',
    city: 'El Puerto de Santa María',
    address: 'C. Valdés, 18, 11500 El Puerto de Santa María, Cádiz',
    phones: ['956 87 05 75', '956 36 53 00', '670 31 32 27'],
    email: 'puerto@cohebu.com',
    hours: 'L–V 09:30–13:30 · 16:30–19:30',
    hoursAlt: 'Lunes también 09:00–14:00 · 17:00–20:00',
    closed: 'S y D cerrados',
    image: '/assets/office-puerto.webp',
  },
  {
    id: 'medina',
    name: 'Medina Sidonia',
    city: 'Medina-Sidonia',
    address: 'P.º del Mercado, s/n, 11170 Medina-Sidonia, Cádiz',
    phones: ['956 42 31 91', '619 761 296'],
    email: 'medina@cohebu.com',
    hours: 'L–V 09:00–14:00',
    hoursAlt: 'También 17:00–20:00',
    closed: 'S y D cerrados',
    image: '/assets/office-medina.webp',
  },
  {
    id: 'sevilla',
    name: 'Sevilla',
    city: 'Sevilla',
    address: 'Av. Eduardo Dato, 69, Edificio Galia, 41005 Sevilla',
    phones: ['954 32 45 96'],
    email: 'sevilla@cohebu.com',
    hours: 'L–V 09:00–14:00 · 17:00–20:00',
    hoursAlt: '',
    closed: 'S y D cerrados',
    image: '/assets/office-sevilla.webp',
  },
  {
    id: 'coria',
    name: 'Coria del Río',
    city: 'Coria del Río',
    address: 'C. Cervantes, 61, 41100 Coria del Río, Sevilla',
    phones: ['622 820 198'],
    email: 'coria@cohebu.com',
    hours: 'L–V 09:00–14:00 · 17:00–20:00',
    hoursAlt: '',
    closed: 'S y D cerrados',
    image: '/assets/office-coria.jpeg',
  },
]

export const news = [
  {
    title: 'Llega COHEB_IA',
    text: 'COHEBU presenta su asistente virtual para dar un servicio más ágil, sin perder el trato de mediador.',
    href: 'https://cohebu.com/noticias/cohebu-mediadores-de-seguros-lanza-coheb_ia-un-asistente-virtual-para-ofrecer-un-servicio-mas-agil-a-sus-clientes/',
    image: '/scenes/scene-noticia-ia.jpg',
  },
  {
    title: 'Certificado ICEA',
    text: 'El Certificado Nacional de Calidad de ICEA reconoce la forma de trabajar de la correduría.',
    href: 'https://cohebu.com/noticias/cohebu-recibe-el-certificado-nacional-de-calidad-de-icea/',
    image: '/scenes/scene-noticia-icea.jpg',
  },
  {
    title: 'Por qué un mediador',
    text: 'Antes de firmar una póliza, la pregunta útil no es cuál es la más barata, sino cuál es la apropiada.',
    href: 'https://cohebu.com/noticias/ventajas-de-recurrir-a-un-mediador-de-seguros/',
    image: '/scenes/scene-noticia-mediador.jpg',
  },
]

export const members = ['ADECOSE', 'Espabrok', 'COLMEDSE']
