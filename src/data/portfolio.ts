/**
 * ÚNICO ARCHIVO QUE HAY QUE EDITAR para cambiar el contenido de la web.
 *
 * Sumar un proyecto: copiá uno de la lista `projects`, pegalo abajo y cambiá los textos y el `id`.
 * Con `featured` sale como tarjeta grande; sin eso, en la lista «Más proyectos».
 * Lo que es opcional y no tengas (link, video, repositorio), no lo pongas: la web no lo muestra.
 * Esta web es pública: acá nunca van claves, contraseñas ni datos de clientes.
 */

export interface SocialLink {
  label: string
  /** Texto que se ve, por ejemplo «@usuario». */
  handle: string
  url: string
}

export interface SiteConfig {
  name: string
  location: string
  headline: string
  /** Dirección final de la web, por ejemplo «https://ginobruno.com». Vacía, se detecta al publicar. */
  url: string
  seo: { title: string; description: string }
  /** Correo de trabajo. Vacío, no se muestra. */
  email: string
  githubUrl: string
  socials: SocialLink[]
}

export type ProjectCover =
  | { type: 'image'; src: string; alt: string; width: number; height: number; fit: 'cover' | 'contain' }
  | { type: 'impact' }
  | { type: 'none' }

export interface ProjectLink {
  label: string
  url: string
}

/** Un link con una línea que explica qué se encuentra ahí. */
export interface Reference extends ProjectLink {
  note: string
}

export type ProjectCategory = 'Sistemas para negocios' | 'IA y automatización' | 'Apps y tiendas'

/** Solo opiniones reales y publicadas con permiso. */
export interface Testimonial {
  quote: string
  author: string
}

export interface Project {
  /** Único, en minúsculas y con guiones. */
  id: string
  title: string
  summary: string
  /** Grupo en el que aparece dentro de «Más proyectos». */
  category: ProjectCategory
  /** Tamaño de la tarjeta si es un proyecto destacado. Sin esto, va a la lista «Más proyectos». */
  featured?: 'normal' | 'wide' | 'tall'
  cover: ProjectCover
  /** Dato corto que se destaca en la tarjeta. */
  highlight?: string
  problem: string
  solution: string[]
  stack: string[]
  results: string[]
  testimonial?: Testimonial
  /** Link de YouTube, TikTok o Google Drive, o un archivo de `public/` como «videos/demo.mp4». */
  video?: string
  /** Botones principales: la web o la demo. */
  links: ProjectLink[]
  /** «Dónde se ve»: cada lugar público donde aparece el proyecto. */
  shownAt: Reference[]
  /** Si no hay ningún lugar público, por qué. */
  notShownReason?: string
  /** «Fuentes»: documentación y datos en los que se apoya. */
  sources: Reference[]
  /** Solo si el repositorio es público. */
  repoUrl?: string
}

export interface StackCategory {
  title: string
  description: string
  items: string[]
}

export interface RoadmapItem {
  period: string
  title: string
  description: string
}

const tiktokUrl = 'https://www.tiktok.com/@_que.pasaria.si.3d_'

export const siteConfig: SiteConfig = {
  name: 'Gino Bruno',
  location: 'Concordia, Argentina',
  headline: 'Armo sistemas, webs y automatizaciones con IA para negocios reales.',
  url: '',
  seo: {
    title: 'Gino Bruno | IA aplicada, automatizaciones y desarrollo web',
    description:
      'Portafolio de Gino Bruno, de Concordia, Entre Ríos: sistemas para negocios locales, webs y automatizaciones hechas con ayuda de la IA.',
  },
  email: '',
  githubUrl: 'https://github.com/ginogh0',
  socials: [
    { label: 'Aparecé, mis páginas y sistemas', handle: 'aparecesistemas.com', url: 'https://aparecesistemas.com' },
    { label: 'TikTok, ¿Qué pasaría si...?', handle: '@_que.pasaria.si.3d_', url: tiktokUrl },
    {
      label: 'Instagram',
      handle: '@aparece.concordia',
      url: 'https://www.instagram.com/aparece.concordia/',
    },
  ],
}

export const projects: Project[] = [
  {
    id: 'climatizacion',
    title: 'App de servicio técnico con IA',
    summary: 'Clientes, equipos, agenda y diagnóstico de fallas para un técnico en refrigeración de Concordia.',
    category: 'Sistemas para negocios',
    featured: 'wide',
    cover: {
      type: 'image',
      src: 'projects/sistema-climatizacion.webp',
      alt: 'App de climatización con la temperatura de una cámara de frío y su versión para celular, con datos de ejemplo',
      width: 1200,
      height: 708,
      fit: 'cover',
    },
    highlight: 'Funciona sin internet',
    problem:
      'Un técnico atiende heladeras, cámaras de frío y aires en lugares donde muchas veces no hay señal. Necesitaba el historial de cada equipo y ayuda para encontrar la falla.',
    solution: [
      'App para celular que guarda todo en el equipo y se sincroniza cuando vuelve la señal.',
      'Diagnóstico con reglas propias a partir de lo que midió el técnico: presión, temperatura y consumo.',
      'IA que lee texto y fotos, da una opinión y se deja corregir. La decisión siempre es del técnico.',
      'Una app aparte para que cada cliente vea solo sus equipos.',
    ],
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'Cloudflare Pages', 'Claude', 'PWA'],
    results: ['Publicada para GC Climatización.', 'Demo abierta, con datos inventados.'],
    testimonial: {
      quote:
        'Tengo en el celular los clientes, los equipos y la agenda, y me ayuda con el diagnóstico de las fallas. Anda aunque no tenga señal.',
      author: 'Guido, GC Climatización',
    },
    links: [{ label: 'Probar la demo', url: 'https://gcclimatizacion.pages.dev/demo/' }],
    shownAt: [
      {
        label: 'Demo de climatización',
        url: 'https://gcclimatizacion.pages.dev/demo/',
        note: 'La app completa con datos inventados.',
      },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#caso-gc-climatizacion',
        note: 'El caso y la opinión del cliente.',
      },
      {
        label: 'Instagram de GC Climatización',
        url: 'https://www.instagram.com/gcclimatizacion.ar/',
        note: 'La cuenta del negocio.',
      },
    ],
    sources: [
      {
        label: 'NIST: datos de refrigerantes',
        url: 'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74986&Mask=4',
        note: 'Valores de presión y temperatura para el diagnóstico.',
      },
      {
        label: 'Arkema: tabla del gas R-134a',
        url: 'https://www.arkema.com/files/live/sites/shared_arkema/files/downloads/products/fluorochemicals/forane-134a-pressure-temperature-chart.pdf',
        note: 'Tabla de presión y temperatura del fabricante.',
      },
      {
        label: 'HVAC PT Charts: guía de fallas',
        url: 'https://hvacptcharts.com/hvac-troubleshooting-guide/',
        note: 'Criterios para reconocer fallas comunes.',
      },
      {
        label: 'Shelly: medidores conectados',
        url: 'https://shelly-api-docs.shelly.cloud/gen2/Devices/Gen3/Shelly1PMG3',
        note: 'Documentación del aparato que mide el consumo de los equipos.',
      },
      { label: 'Supabase', url: 'https://supabase.com/docs', note: 'Documentación de la base de datos y los accesos.' },
    ],
  },
  {
    id: 'contenido-ia',
    title: '¿Qué pasaría si...?',
    summary: 'Mi cuenta de TikTok: catástrofes y curiosidades en 3D, hechas con ayuda de la IA.',
    category: 'IA y automatización',
    featured: 'tall',
    cover: { type: 'impact' },
    highlight: '100.500 vistas en un video',
    problem:
      'Un video de pocos segundos tiene que captar la atención enseguida, y una simulación en 3D hecha a mano lleva mucho trabajo.',
    solution: [
      'Una pregunta que cualquiera entiende: ¿qué pasaría si un asteroide cayera sobre el Obelisco?',
      'Guion, escena y textos preparados con herramientas de IA.',
      'Escenas en 3D y edición generadas con código, para corregir y volver a producir sin empezar de cero.',
    ],
    stack: ['Claude Code', 'HyperFrames', 'Blender', 'Python', 'Remotion'],
    results: [
      '100.500 vistas y 6.180 me gusta en la simulación del Obelisco.',
      'Unas 200.000 vistas entre los 8 videos de la cuenta y 858 seguidores.',
      'Números tomados de TikTok el 24 de diciembre de 2026.',
    ],
    video: `${tiktokUrl}/video/7698144284318485761`,
    links: [{ label: 'Ver mi cuenta de TikTok', url: tiktokUrl }],
    shownAt: [
      { label: 'TikTok, @_que.pasaria.si.3d_', url: tiktokUrl, note: 'La cuenta con todas las simulaciones.' },
      {
        label: 'El asteroide en el Obelisco',
        url: `${tiktokUrl}/video/7698144284318485761`,
        note: '100.500 vistas.',
      },
      {
        label: 'El Sol convertido en un agujero negro',
        url: `${tiktokUrl}/video/7697985522622418182`,
        note: '64.400 vistas.',
      },
      {
        label: 'Un tornado F5 en la 9 de Julio',
        url: `${tiktokUrl}/video/7698956612219768065`,
        note: '20.900 vistas.',
      },
    ],
    sources: [
      {
        label: 'Obelisco de Buenos Aires',
        url: 'https://es.wikipedia.org/wiki/Obelisco_de_Buenos_Aires',
        note: 'Las medidas del dibujo de la tarjeta.',
      },
      { label: 'HyperFrames', url: 'https://hyperframes.heygen.com', note: 'Herramienta para armar videos con código.' },
      {
        label: 'Blender con Python',
        url: 'https://docs.blender.org/api/current/',
        note: 'Documentación para generar escenas en 3D con código.',
      },
      { label: 'Remotion', url: 'https://www.remotion.dev/docs', note: 'Documentación para editar videos con código.' },
    ],
  },
  {
    id: 'dona',
    title: 'Dona, dictado médico',
    summary: 'Una médica dicta la consulta y la app arma el borrador. La IA corre en el propio dispositivo.',
    category: 'IA y automatización',
    featured: 'wide',
    cover: {
      type: 'image',
      src: 'projects/dona-dictado.webp',
      alt: 'Borrador de una nota médica ordenado por secciones, con las dudas marcadas y datos ficticios',
      width: 1200,
      height: 708,
      fit: 'cover',
    },
    highlight: 'El audio no sale del equipo',
    problem:
      'Escribir la nota después de cada consulta lleva tiempo. Mandar ese audio a un servicio de internet expone datos muy sensibles.',
    solution: [
      'El reconocimiento de voz funciona dentro del navegador, con el modelo Whisper.',
      'La nota se ordena por secciones usando solo las frases dictadas, sin inventar texto.',
      'La app marca lo dudoso, como una cifra sin unidad o un lado corregido, y deja volver a escuchar cada frase.',
    ],
    stack: ['TypeScript', 'React', 'Whisper', 'Transformers.js', 'PWA', 'Playwright'],
    results: [
      'Demo publicada, solo para datos ficticios. No está habilitada para uso clínico.',
      'Comparé dos modelos con el mismo audio: el elegido se equivocó en 9,4 de cada 100 palabras y el otro, en 24,5.',
    ],
    links: [{ label: 'Probar la demo', url: 'https://dona-dictado.pages.dev' }],
    shownAt: [
      { label: 'dona-dictado.pages.dev', url: 'https://dona-dictado.pages.dev', note: 'La demo con datos ficticios.' },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#caso-dona-dictado-medico',
        note: 'El caso, entre los trabajos de mi emprendimiento.',
      },
    ],
    sources: [
      {
        label: 'Whisper base',
        url: 'https://huggingface.co/onnx-community/whisper-base',
        note: 'El modelo de voz a texto que usa la app.',
      },
      {
        label: 'Transformers.js',
        url: 'https://huggingface.co/docs/transformers.js/index',
        note: 'Documentación para correr modelos dentro del navegador.',
      },
      { label: 'Playwright', url: 'https://playwright.dev/docs/intro', note: 'Documentación de las pruebas automáticas.' },
    ],
  },
  {
    id: 'yointima',
    title: 'YoIntima',
    summary: 'Tienda online, panel de stock y presencia en Google para un comercio de lencería.',
    category: 'Apps y tiendas',
    featured: 'normal',
    cover: {
      type: 'image',
      src: 'projects/yointima-logo.webp',
      alt: 'Logo de YoIntima',
      width: 420,
      height: 211,
      fit: 'contain',
    },
    highlight: 'yointima.com',
    problem:
      'El comercio necesitaba que lo encontraran en Google, un lugar propio donde vender y una forma rápida de cargar la mercadería.',
    solution: [
      'Tienda con catálogo y filtros. El pedido sale por WhatsApp con el mensaje ya armado.',
      'Panel para el celular: carga la mercadería desde el PDF del proveedor, controla el stock por color y talle, y vende con código de barras.',
      'Dominio propio en Cloudflare, y trabajo con Google Business Profile y Search Console.',
      'Datos estructurados: cada producto le informa a Google su marca y su oferta.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Cloudflare Workers', 'Search Console', 'Google Business Profile'],
    results: [
      'Tienda publicada y funcionando en su propio dominio.',
      'Mapa del sitio y datos de producto listos para que Google los lea.',
    ],
    links: [{ label: 'Visitar yointima.com', url: 'https://yointima.com' }],
    shownAt: [
      { label: 'yointima.com', url: 'https://yointima.com', note: 'La tienda, abierta al público.' },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#caso-yo-intima',
        note: 'El panel de stock y ventas.',
      },
      { label: 'Instagram de YoIntima', url: 'https://www.instagram.com/yointima_/', note: 'La cuenta del comercio.' },
    ],
    sources: [
      {
        label: 'Google: datos estructurados de producto',
        url: 'https://developers.google.com/search/docs/appearance/structured-data/product',
        note: 'Qué datos de cada producto puede leer el buscador.',
      },
      { label: 'Schema.org: Product', url: 'https://schema.org/Product', note: 'El formato de esos datos.' },
      {
        label: 'Cloudflare Workers',
        url: 'https://developers.cloudflare.com/workers/',
        note: 'Documentación del servicio donde está publicada.',
      },
      { label: 'Next.js', url: 'https://nextjs.org/docs', note: 'Documentación de la herramienta con la que está hecha.' },
      { label: 'Supabase', url: 'https://supabase.com/docs', note: 'Documentación de la base de datos y las fotos.' },
    ],
  },
  {
    id: 'muebleria',
    title: 'Sistema para una fábrica de muebles',
    summary: 'Trabajos, presupuestos y caja en un solo lugar para El Galpón Amoblamientos.',
    category: 'Sistemas para negocios',
    featured: 'normal',
    cover: {
      type: 'image',
      src: 'projects/sistema-muebleria.webp',
      alt: 'Calendario de entregas y cuotas del sistema, con un negocio inventado',
      width: 1024,
      height: 607,
      fit: 'cover',
    },
    highlight: 'En uso',
    problem: 'La caja y los trabajos se llevaban en planillas de Excel, y costaba saber si cada mueble había dejado ganancia.',
    solution: [
      'Cada gasto se carga en su trabajo y se compara con lo presupuestado.',
      'Calendario con entregas, cuotas y atrasos.',
      'Las planillas que ya tenían se pasaron al sistema.',
    ],
    stack: ['JavaScript', 'Node.js', 'Cloudflare Pages', 'Cloudflare D1'],
    results: ['En uso en el negocio desde diciembre de 2026.', 'Demo abierta con un negocio inventado.'],
    testimonial: {
      quote:
        '…ya podemos decir que nos agiliza bastante los registros de caja y trabajos que antes realizábamos en planillas Excel.',
      author: 'Javier y Joni, El Galpón Amoblamientos',
    },
    links: [{ label: 'Probar la demo', url: 'https://aparecesistemas.com/ejemplos/sistema-galpon/' }],
    shownAt: [
      {
        label: 'Demo del sistema',
        url: 'https://aparecesistemas.com/ejemplos/sistema-galpon/',
        note: 'El sistema con un negocio inventado.',
      },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#caso-el-galpon-amoblamientos',
        note: 'El caso y la opinión completa de los dueños.',
      },
    ],
    sources: [
      {
        label: 'Cloudflare D1',
        url: 'https://developers.cloudflare.com/d1/',
        note: 'Documentación de la base de datos.',
      },
      {
        label: 'Cloudflare Pages',
        url: 'https://developers.cloudflare.com/pages/',
        note: 'Documentación del servicio donde está publicado.',
      },
    ],
  },
  {
    id: 'anota',
    title: 'Anotá',
    summary: 'Tareas, notas, calendario y comidas en una app que se usa en la compu y el celular.',
    category: 'Apps y tiendas',
    featured: 'normal',
    cover: {
      type: 'image',
      src: 'projects/anota.webp',
      alt: 'Calendario de Anotá en la computadora y lista de tareas de hoy en el celular, con datos de ejemplo',
      width: 1200,
      height: 708,
      fit: 'cover',
    },
    highlight: 'Con IA para links y comidas',
    problem: 'Las tareas estaban en un lado, las notas en otro y los videos guardados en un chat.',
    solution: [
      'Una sola app que se sincroniza entre dispositivos, funciona sin internet y avisa cuando toca hacer algo.',
      'La IA resume los links que se guardan y calcula comidas a partir de un texto o una foto.',
      'Si dos dispositivos cambian lo mismo, los datos se combinan campo por campo.',
    ],
    stack: ['JavaScript', 'Cloudflare Workers', 'Workers AI', 'Cloudflare D1', 'PWA'],
    results: ['Publicada y en uso.', 'Demo abierta con datos de prueba.'],
    testimonial: {
      quote: 'Ahora está todo en Anotá: lo cargo en la compu, lo veo en el celular y me avisa cuando toca hacer algo.',
      author: 'Joaquín, amigo que la usa',
    },
    links: [{ label: 'Probar la demo', url: 'https://aparecesistemas.com/ejemplos/app-anota/' }],
    shownAt: [
      {
        label: 'Demo de Anotá',
        url: 'https://aparecesistemas.com/ejemplos/app-anota/',
        note: 'La app con datos de prueba.',
      },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#app-anota',
        note: 'La presentación de la app.',
      },
    ],
    sources: [
      {
        label: 'Cloudflare Workers AI',
        url: 'https://developers.cloudflare.com/workers-ai/',
        note: 'Documentación de los modelos de IA que usa.',
      },
      {
        label: 'Open Food Facts',
        url: 'https://world.openfoodfacts.org/data',
        note: 'Datos abiertos de alimentos para el código de barras.',
      },
      { label: 'PWA en web.dev', url: 'https://web.dev/learn/pwa', note: 'Guía de apps web que se instalan.' },
    ],
  },
  {
    id: 'taller',
    title: 'Taller ConcorMec',
    summary: 'Página y sistema con órdenes de trabajo, turnos, señas y fotos de cada auto.',
    category: 'Sistemas para negocios',
    cover: {
      type: 'image',
      src: 'projects/taller-concormec.webp',
      alt: 'Página del Taller ConcorMec',
      width: 1000,
      height: 495,
      fit: 'cover',
    },
    problem: 'El taller necesitaba mostrar lo que hace y seguir cada auto sin depender de papeles y chats.',
    solution: [
      'Página con los servicios del taller y un botón para pedir turno.',
      'Sistema interno con órdenes de trabajo, turnos, señas y fotos.',
    ],
    stack: ['JavaScript', 'Cloudflare Pages', 'Cloudflare D1'],
    results: ['Página publicada y sistema entregado al taller.'],
    links: [{ label: 'Ver la página del taller', url: 'https://taller-concormec.pages.dev' }],
    shownAt: [
      {
        label: 'taller-concormec.pages.dev',
        url: 'https://taller-concormec.pages.dev',
        note: 'La página, abierta al público.',
      },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#caso-taller-concormec',
        note: 'El caso, con la página y el sistema.',
      },
    ],
    sources: [
      {
        label: 'Cloudflare Pages',
        url: 'https://developers.cloudflare.com/pages/',
        note: 'Documentación del servicio donde está publicada.',
      },
      { label: 'Cloudflare D1', url: 'https://developers.cloudflare.com/d1/', note: 'Documentación de la base de datos.' },
    ],
  },
  {
    id: 'gimnasio',
    title: 'TDE Gimnasio',
    summary: 'Alumnos, cuotas y la lista de cada clase, desde el celular o la compu.',
    category: 'Sistemas para negocios',
    cover: {
      type: 'image',
      src: 'projects/tde-gimnasio.webp',
      alt: 'Página de TDE Gimnasio',
      width: 1000,
      height: 590,
      fit: 'cover',
    },
    problem: 'Controlar asistencias y pagos por separado llevaba tiempo y se prestaba a errores.',
    solution: [
      'Página del gimnasio con consulta de turnos por WhatsApp.',
      'Sistema con alumnos, cuotas y asistencia de cada clase.',
      'Mejoras hechas a partir de los comentarios de quien lo usa.',
    ],
    stack: ['JavaScript', 'Cloudflare Pages', 'Cloudflare D1'],
    results: ['En uso en el gimnasio.'],
    testimonial: {
      quote:
        'El programa nos ayudó a simplificar el control de asistencias de los alumnos y los pagos en un solo lugar. Es muy fácil de usar.',
      author: 'Paula, TDE Gimnasio',
    },
    links: [{ label: 'Ver la página del gimnasio', url: 'https://tde-gimnasio.pages.dev' }],
    shownAt: [
      { label: 'tde-gimnasio.pages.dev', url: 'https://tde-gimnasio.pages.dev', note: 'La página, abierta al público.' },
      {
        label: 'aparecesistemas.com',
        url: 'https://aparecesistemas.com/#caso-tde-gimnasio',
        note: 'El caso y la opinión de la clienta.',
      },
    ],
    sources: [
      { label: 'Cloudflare D1', url: 'https://developers.cloudflare.com/d1/', note: 'Documentación de la base de datos.' },
    ],
  },
  {
    id: 'ferreteria',
    title: 'Sistema para ferreterías',
    summary: 'Ventas, stock y clientes en la compu del local. Hecho en equipo.',
    category: 'Sistemas para negocios',
    cover: { type: 'none' },
    problem: 'En una ferretería hay miles de productos parecidos y el mostrador no puede esperar.',
    solution: [
      'Buscador que entiende abreviaturas, como «torni 4x40».',
      'Aumento de precios por categoría o marca, con ejemplos antes de aplicarlo.',
      'Se instala en la compu del local y hace copias de seguridad.',
    ],
    stack: ['Node.js', 'Express', 'SQLite'],
    results: ['Versión 0.7, con una demo para probar.'],
    links: [{ label: 'Probar la demo', url: 'https://aparecesistemas.com/ejemplos/sistema-ferreteria/' }],
    shownAt: [
      {
        label: 'Demo de ferretería',
        url: 'https://aparecesistemas.com/ejemplos/sistema-ferreteria/',
        note: 'Un ejemplo del sistema con datos de prueba.',
      },
    ],
    sources: [
      { label: 'Express', url: 'https://expressjs.com/', note: 'Documentación del servidor.' },
      { label: 'SQLite', url: 'https://www.sqlite.org/docs.html', note: 'Documentación de la base de datos.' },
    ],
  },
  {
    id: 'oficina-3d',
    title: 'Oficina 3D de agentes',
    summary: 'Una oficina en 3D donde cada personaje es un agente de IA con su puesto y su estado en vivo.',
    category: 'IA y automatización',
    cover: {
      type: 'image',
      src: 'projects/oficina-noche.webp',
      alt: 'Oficina 3D de noche, con dos edificios, carteles de neón y agentes en sus escritorios',
      width: 1920,
      height: 1080,
      fit: 'cover',
    },
    problem: 'Cuando varios agentes trabajan a la vez, una lista de tareas no deja ver quién está con qué ni qué espera respuesta.',
    solution: [
      'Diez agentes con nombre y puesto: vender, hacer seguimiento, ordenar el tablero, buscar clientes, cobrar y leer los números.',
      'Se ve en el momento quién trabaja, quién está libre y quién dejó algo para revisar.',
      'La luz acompaña la hora del día y cada personaje va a su escritorio cuando tiene un pedido.',
      'Los agentes preparan y una persona aprueba: nada se manda solo.',
    ],
    stack: ['Three.js', 'Blender', 'Python', 'JavaScript', 'Node.js', 'Claude Code'],
    results: ['Funciona en mi compu, conectada al CRM. Sigo desarrollándola.'],
    links: [{ label: 'Verla en la portada', url: '#' }],
    shownAt: [],
    notShownReason:
      'Es de uso propio porque trabaja con contactos reales. En la portada de esta web hay una imagen real de la oficina, con datos inventados.',
    sources: [
      { label: 'Three.js', url: 'https://threejs.org/docs/', note: 'Documentación para mostrar 3D en el navegador.' },
      {
        label: 'Blender con Python',
        url: 'https://docs.blender.org/api/current/',
        note: 'Documentación para construir los edificios con código.',
      },
      {
        label: 'Claude Code',
        url: 'https://code.claude.com/docs',
        note: 'Documentación de la herramienta con la que piensan los agentes.',
      },
    ],
  },
  {
    id: 'crm',
    title: 'CRM con agentes',
    summary: 'Clientes, mensajes, agenda, presupuestos y plata en un solo lugar, con agentes que preparan el trabajo.',
    category: 'IA y automatización',
    cover: {
      type: 'image',
      src: 'projects/crm-inicio.webp',
      alt: 'Inicio del CRM con gráficos de mensajes, embudo de ventas y plata por mes, con datos inventados',
      width: 1600,
      height: 945,
      fit: 'cover',
    },
    problem: 'Con los clientes repartidos entre chats, notas y planillas, es fácil olvidarse de alguien o escribirle dos veces.',
    solution: [
      'Inicio con lo que conviene hacer hoy, el embudo de ventas y la plata del mes.',
      'Tablero por etapas, mensajes, agenda, presupuestos, informes y páginas entregadas.',
      'Se le puede pedir algo a un agente con una frase, y lo que propone espera aprobación.',
      'Reglas de cuidado: los teléfonos y la plata general no le llegan al modelo, y a quien no contestó no se le insiste.',
    ],
    stack: ['Node.js', 'JavaScript', 'CSS', 'Claude Code'],
    results: ['Lo uso en mi compu y tiene pruebas automáticas. Sigo desarrollándolo.'],
    links: [{ label: 'Ver las pantallas', url: '#crm' }],
    shownAt: [],
    notShownReason: 'Es de uso propio porque guarda contactos reales. Las capturas de esta web usan negocios inventados.',
    sources: [
      { label: 'Node.js', url: 'https://nodejs.org/docs/latest/api/', note: 'Documentación de la base sobre la que corre.' },
      {
        label: 'MDN: avisos en vivo del servidor',
        url: 'https://developer.mozilla.org/es/docs/Web/API/Server-sent_events',
        note: 'Cómo se actualiza la pantalla sin recargarla.',
      },
      {
        label: 'Claude Code',
        url: 'https://code.claude.com/docs',
        note: 'Documentación de la herramienta con la que piensan los agentes.',
      },
    ],
  },
  {
    id: 'sistemas-utiles',
    title: 'Asistentes para el día a día',
    summary: 'Resumen de la mañana, correo ordenado, revisión semanal y un consejo para decidir.',
    category: 'IA y automatización',
    cover: { type: 'none' },
    problem: 'La información del día está repartida entre el correo, los proyectos y las tareas pendientes.',
    solution: [
      'Un resumen con las tres cosas más importantes del día.',
      'El correo se separa por urgencia y las respuestas quedan como borrador.',
      'Cinco asesores de IA miran una decisión por separado y arman una recomendación.',
    ],
    stack: ['Claude Code', 'Tareas programadas', 'Gmail'],
    results: ['En uso propio.'],
    links: [],
    shownAt: [],
    notShownReason:
      'Es de uso propio: trabaja con correo y tareas personales.',
    sources: [
      { label: 'Claude Code', url: 'https://code.claude.com/docs', note: 'Documentación de las automatizaciones.' },
    ],
  },
]

export const stack: StackCategory[] = [
  {
    title: 'IA y automatización',
    description: 'Para diseñar, programar y revisar más rápido.',
    items: ['Claude Code', 'Codex y ChatGPT', 'Agentes con herramientas', 'IA dentro de apps', 'Whisper en el navegador'],
  },
  {
    title: 'Desarrollo y datos',
    description: 'Para guardar la información y publicar cada proyecto.',
    items: ['TypeScript y JavaScript', 'React y Next.js', 'Node.js', 'Supabase (PostgreSQL)', 'Cloudflare', 'GitHub'],
  },
  {
    title: 'En formación',
    description: 'La base que estoy reforzando para la carrera.',
    items: ['Inglés técnico', 'Matemática avanzada', 'Lógica para IA', 'Python', 'C#'],
  },
]

export const roadmapIntro =
  'Empecé por lo práctico: construir, mostrarlo y corregirlo con quien lo usa. El próximo paso es sumar la base teórica.'

export const roadmap: RoadmapItem[] = [
  {
    period: 'Hoy',
    title: 'Proyectos en uso',
    description: 'Tengo mi emprendimiento, Aparecé, con sistemas y webs para negocios de Concordia.',
  },
  {
    period: 'En paralelo',
    title: 'Inglés, matemática y lógica',
    description: 'Estudio lo que más voy a necesitar para entender cómo funcionan los modelos.',
  },
  {
    period: 'Desde 2027',
    title: 'Formación en IA y ciencia de datos',
    description:
      'Cursos, práctica con datos y más base teórica, camino a Ingeniería en IA o Ciencia de Datos.',
  },
]
