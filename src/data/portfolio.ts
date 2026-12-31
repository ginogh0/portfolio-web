/**
 * ÚNICO ARCHIVO QUE HAY QUE EDITAR para cambiar el contenido de la web.
 *
 * Sumar un proyecto: copiá uno de la lista `projectList`, pegalo abajo y cambiá los textos y el `id`.
 * El `id` arma la dirección de la ficha: con `id: 'dona'` queda en «#caso/dona».
 * Los tres casos grandes de arriba se eligen en `mainCaseIds`. Los de clientes salen primero solos.
 * Lo que es opcional y no tengas (link, video, repositorio, «cómo se hizo»), no lo pongas: la web no lo muestra.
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
  /** A dónde lleva «Hablemos». */
  contactUrl: string
  contactHandle: string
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

export type ProjectCategory = 'Sistemas para negocios' | 'IA y automatización' | 'Apps y tiendas' | 'Videos'

/** De quién es el trabajo: los de clientes salen primero. */
export type ProjectKind = 'cliente' | 'propio' | 'contenido'

/**
 * «Cómo se hizo». Solo hechos que figuran en las notas del proyecto. Cada lista es opcional:
 * si no hay nada comprobado, no se pone y la web no muestra ese bloque.
 */
export interface Making {
  /** Qué se decidió y quién lo pidió. */
  decided?: string[]
  /** Qué parte hizo la IA. */
  ai?: string[]
  /** Qué falló y cómo se corrigió. */
  failed?: string[]
  /** Qué aprendí. Lo escribe Gino con sus palabras; mientras esté vacío, no se muestra. */
  learned?: string
}

/** Solo opiniones reales y publicadas con permiso. */
export interface Testimonial {
  quote: string
  author: string
}

export interface Project {
  /** Único, en minúsculas y con guiones. */
  id: string
  /** El problema que resuelve, dicho como lo diría quien lo sufre. */
  title: string
  /** Nombre del proyecto o del negocio. */
  name: string
  /** En qué está hoy: «En uso», «Demo con datos ficticios»… */
  status: string
  kind: ProjectKind
  /** La idea principal, en una o dos frases. Abre la ficha. */
  lead: string
  /** «Qué podés comprobar»: qué puede probar el visitante y qué no. */
  check: string
  summary: string
  /** Para los filtros de la lista. */
  category: ProjectCategory
  cover: ProjectCover
  /** Dato corto que se destaca. */
  highlight?: string
  problem: string
  solution: string[]
  making?: Making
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

const tiktokUrl = 'https://www.tiktok.com/@_que.pasaria.si.3d_'

export const siteConfig: SiteConfig = {
  name: 'Gino Bruno',
  location: 'Concordia, Argentina',
  headline: 'Hago sistemas y páginas para que los negocios dejen de perder tiempo con planillas y papeles.',
  contactUrl: 'https://www.instagram.com/aparece.concordia/',
  contactHandle: '@aparece.concordia',
  url: '',
  seo: {
    title: 'Gino Bruno | Sistemas y páginas web para negocios',
    description:
      'Proyectos de Gino Bruno, de Concordia, Entre Ríos: sistemas en uso en negocios locales, una oficina 3D de agentes de IA y demos para probar.',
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

const projectList: Project[] = [
  {
    id: 'climatizacion',
    title: 'Una visita técnica sin señal',
    name: 'GC Climatización',
    status: 'En uso',
    kind: 'cliente',
    lead: 'La visita queda guardada aunque se corte la conexión. La IA sugiere y el técnico decide.',
    check: 'En la demo, buscá un equipo y mirá sus mediciones. Guardar sin conexión no se puede probar en la demo: eso funciona con una cuenta real del sistema.',
    summary: 'Clientes, equipos, agenda y diagnóstico de fallas para un técnico en refrigeración de Concordia.',
    category: 'Sistemas para negocios',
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
    making: {
      decided: [
        'Que ande sin internet, porque Guido trabaja en lugares sin señal.',
        'El diagnóstico se apoya en reglas fijas, que funcionan sin conexión. La IA solo da una opinión.',
        'La app para los clientes de Guido no estaba en el plan: se sumó cuando él la pidió.',
      ],
      ai: [
        'Claude escribió el código y lo publicó.',
        'Propuso cosas que no estaban pedidas y quedaron, como las garantías que se cuentan solas y el recorrido del día.',
        'Una revisión del código terminó en seis arreglos.',
      ],
      failed: [
        'Al sincronizar bajaban 39 de 66 registros.',
        'El diagnóstico decía «probable» con solo dos señales.',
        'La pantalla de inicio no abría. Apareció probando, antes de publicar.',
        'La app tomaba como normal un día en que el equipo tenía fallas.',
        'Todo eso se corrigió el 21 de diciembre de 2026.',
      ],
    },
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
    title: 'Contar una pregunta en pocos segundos',
    name: '¿Qué pasaría si...?, mi cuenta de TikTok',
    status: 'Cuenta activa',
    kind: 'contenido',
    lead: 'Probé cómo contar una pregunta en pocos segundos, con simulaciones en 3D y edición hecha con código.',
    check: 'El video se puede ver acá mismo. Los números son los que mostraba TikTok el 24 de diciembre de 2026 y no se actualizan solos.',
    summary: 'Mi cuenta de TikTok: catástrofes y curiosidades en 3D, hechas con ayuda de la IA.',
    category: 'Videos',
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
    id: 'misterio-minimo',
    title: 'Contar un misterio real en menos de un minuto',
    name: 'Misterio Mínimo, shorts animados',
    status: 'Cuenta nueva, primer short publicado',
    kind: 'contenido',
    lead: 'Cada short cuenta un caso real en 3D de pocos polígonos. Si algo es leyenda, el video lo dice.',
    check: 'El primer short se puede ver en las dos cuentas: es la historia de Villa Epecuén, el pueblo que quedó bajo el agua.',
    summary: 'Mi cuenta de historias reales en Instagram y TikTok, con escenas 3D hechas con código.',
    category: 'Videos',
    cover: {
      type: 'image',
      src: 'projects/misterio-minimo.webp',
      alt: 'Dos escenas 3D del short de Epecuén: una calle con un hotel inundado y un hombre junto a su casa de ladrillo al atardecer',
      width: 1200,
      height: 683,
      fit: 'cover',
    },
    problem: 'Una historia real tiene muchos datos y poco tiempo para contarlos. Es fácil exagerar para que enganche.',
    solution: [
      'El hecho central y las cifras se buscan en dos fuentes antes de escribir el guion.',
      'Las escenas se arman con código, así se corrige una parte sin rehacer todo.',
      'Cada escena tiene su ambiente y los objetos suenan cuando se mueven.',
    ],
    making: {
      failed: [
        'Los primeros videos iban muy rápido y el sonido en cada cambio de escena molestaba. Bajé el ritmo, saqué ese efecto y sumé sonido ambiente.',
      ],
    },
    stack: ['Three.js', 'HyperFrames', 'Python', 'FFmpeg'],
    results: ['Primer short publicado el 30 de diciembre de 2026 en Instagram y TikTok.'],
    links: [
      { label: 'Ver en Instagram', url: 'https://www.instagram.com/misteriominimo/' },
      { label: 'Ver en TikTok', url: 'https://www.tiktok.com/@misteriominimo' },
    ],
    shownAt: [
      { label: 'Instagram, @misteriominimo', url: 'https://www.instagram.com/misteriominimo/', note: 'La cuenta con los shorts.' },
      { label: 'TikTok, @misteriominimo', url: 'https://www.tiktok.com/@misteriominimo', note: 'Los mismos shorts.' },
    ],
    sources: [
      { label: 'Three.js', url: 'https://threejs.org/docs/', note: 'Documentación para armar las escenas 3D.' },
      { label: 'HyperFrames', url: 'https://hyperframes.heygen.com', note: 'Herramienta para armar videos con código.' },
    ],
  },
  {
    id: 'enigma',
    title: 'Pasar de una idea a un short de misterio',
    name: 'Enigma, skill para Claude Code',
    status: 'A la venta',
    kind: 'propio',
    lead: 'Se escribe una idea en español y la skill arma un short vertical, con guion, escenas 3D y subtítulos.',
    check: 'En la página está el short completo de los fareros de las islas Flannan, hecho con Enigma. Para usarla hace falta Claude Code, que es pago y no viene incluido.',
    summary: 'Mi primer producto digital: una skill para crear shorts animados de misterio, con su página y su tienda.',
    category: 'Apps y tiendas',
    cover: {
      type: 'image',
      src: 'projects/enigma.webp',
      alt: 'Escena 3D pixelada: un farero de impermeable amarillo en un muelle, bajo la lluvia, con el faro encendido',
      width: 1200,
      height: 675,
      fit: 'cover',
    },
    highlight: 'Mi primer producto a la venta',
    problem: 'Hacer un short animado pide guion, escenas, sonido y edición. Empezar de cero en cada video lleva mucho tiempo.',
    solution: [
      'Trae cuatro escenas para cambiarles el lugar, la fecha, el clima y el texto.',
      'Incluye un short completo de 58 segundos, con sus escenas abiertas para ver cómo está hecho.',
      'Se elige entre cinco ambientes: marea, archivo, hielo, selva y día.',
      'La página, el cobro y el envío de la descarga funcionan en la misma tienda.',
    ],
    making: {
      decided: ['La página aclara qué hay que pagar aparte y no promete vistas ni ingresos.'],
      ai: [
        'El motor se apoya en claude-animation-skills, de Artem Novitckii, con licencia libre MIT, y en herramientas de Adrián Sáenz. Las escenas, los personajes y los guiones de misterio son propios de Enigma.',
      ],
    },
    stack: ['Claude Code', 'Three.js', 'HyperFrames', 'Python', 'Hostinger'],
    results: ['Página publicada y venta abierta desde el 30 de diciembre de 2026.'],
    links: [{ label: 'Ver Enigma', url: 'https://misteriominimo.com' }],
    shownAt: [{ label: 'misteriominimo.com', url: 'https://misteriominimo.com', note: 'La página, con el short completo y las preguntas.' }],
    sources: [
      { label: 'Skills de Claude Code', url: 'https://code.claude.com/docs/en/skills', note: 'Documentación de qué es una skill y cómo se usa.' },
      { label: 'Three.js', url: 'https://threejs.org/docs/', note: 'Documentación para armar las escenas 3D.' },
    ],
  },
  {
    id: 'dona',
    title: 'Del dictado al borrador, sin que el audio salga del equipo',
    name: 'Dona, dictado médico',
    status: 'Demo con datos ficticios',
    kind: 'propio',
    lead: 'El navegador transcribe el audio en el mismo equipo y marca las frases dudosas para que las revise una persona.',
    check: 'Abrí la demo y usá el audio de ejemplo. No cargues datos reales de pacientes: es una prueba y no está habilitada para uso clínico.',
    summary: 'Una médica dicta la consulta y la app arma el borrador. La IA corre en el propio dispositivo.',
    category: 'IA y automatización',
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
    making: {
      ai: [
        'Claude hizo el diseño, el código, las pruebas y los documentos. Codex revisó el código.',
        'La voz del audio de ejemplo se generó con ElevenLabs: no es de una persona real.',
      ],
      failed: [
        'El ejemplo se trababa al bajar el modelo, en «65 de 76 MB».',
        'Una regla de seguridad de la página bloqueaba las letras.',
        'Se probó darle al modelo el audio anterior como contexto. En una grabación el error bajó de 17,0 % a 15,1 % y en otra subió de 20,8 % a 22,6 %, así que se descartó.',
        'Sigue pendiente: cuando la app corta el audio frase por frase, se equivoca más que con el archivo entero.',
      ],
    },
    results: [
      'Demo publicada, solo para datos ficticios. No está habilitada para uso clínico.',
      'Un ensayo puntual, el 12 de diciembre de 2026: con un mismo audio de 36 segundos y 53 palabras (voz sintética, texto ficticio), el modelo elegido se equivocó en 9,4 de cada 100 palabras y el más chico, en 24,5.',
      'Es una sola corrida con el archivo entero. No alcanza para decir cómo rinde con voces reales.',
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
    title: 'Vender por internet y saber qué queda en stock',
    name: 'YoIntima',
    status: 'Tienda publicada',
    kind: 'cliente',
    lead: 'El pedido empieza en el catálogo y llega al comercio por WhatsApp con el detalle ya armado.',
    check: 'Recorré el catálogo y los filtros sin mandar pedidos. El panel de stock es interno y no se ve desde afuera.',
    summary: 'Tienda online, panel de stock y presencia en Google para un comercio de lencería.',
    category: 'Apps y tiendas',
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
    title: '¿Cuánto dejó cada mueble?',
    name: 'El Galpón Amoblamientos',
    status: 'En uso',
    kind: 'cliente',
    lead: 'Cada gasto se anota en el trabajo al que corresponde. Así se ve la diferencia entre lo presupuestado y lo que costó.',
    check: 'En la demo, seguí un trabajo desde el presupuesto hasta la caja. La opinión de los dueños cuenta su experiencia: el tiempo que ahorran no está medido.',
    summary: 'Trabajos, presupuestos y caja en un solo lugar para El Galpón Amoblamientos.',
    category: 'Sistemas para negocios',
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
    making: {
      decided: [
        'Javier, uno de los dueños, marcó lo principal: que cada gasto quede en su trabajo.',
        'También pidió no cargar más planillas viejas y que los presupuestos tengan numeración propia.',
        'La suma por día se sacó porque a él lo confundía.',
        'Yo pedí tres perfiles privados, uno por persona, y un logo que se viera más.',
      ],
      ai: [
        'Hubo una revisión cruzada con Codex y otra automática. Lo que encontraron se arregló.',
        'La contraseña del sistema no la conoce ni la escribe la IA.',
      ],
      failed: [
        'El saludo decía «Buen día» pasada la medianoche.',
        'El reparto por socio dio 0 % durante tres días, hasta que se corrigió el 13 de diciembre.',
        'Un cuadro de ganancias contaba trabajos viejos y hubo que corregir qué sumaba.',
        'Con un número de WhatsApp incompleto el sistema armaba mal el contacto. Ahora, si el número no está entero, no arma ninguno.',
      ],
    },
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
    title: 'Tareas, notas y links que estaban en tres lugares',
    name: 'Anotá',
    status: 'En uso',
    kind: 'propio',
    lead: 'Las notas y las tareas se sincronizan entre la compu y el celular, y la app avisa cuando toca hacer algo.',
    check: 'La demo deja mirar las tareas y el calendario con datos de prueba.',
    summary: 'Tareas, notas, calendario y comidas en una app que se usa en la compu y el celular.',
    category: 'Apps y tiendas',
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
    title: 'Seguir cada auto sin papeles ni chats',
    name: 'Taller ConcorMec',
    status: 'Sistema entregado',
    kind: 'cliente',
    lead: 'La página es pública. Las órdenes de trabajo y las fotos de cada auto quedan en el sistema interno.',
    check: 'En la página se ven los servicios y el botón para pedir turno. El sistema interno se muestra en el caso de Aparecé.',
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
    title: 'Asistencias y cuotas en un solo lugar',
    name: 'TDE Gimnasio',
    status: 'En uso',
    kind: 'cliente',
    lead: 'La lista de cada clase y las cuotas se consultan en el mismo sistema.',
    check: 'La página pública presenta el gimnasio. El caso de Aparecé tiene la opinión de quien usa el sistema.',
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
    id: 'demo-taller',
    title: 'Saber qué auto está frenado y qué plata falta cobrar',
    name: 'Sistema para talleres, demo',
    status: 'Demo con datos inventados',
    kind: 'propio',
    lead: 'La pantalla de inicio muestra en qué etapa está cada auto y cuánta plata volvió por retomar presupuestos, avisos y deudas.',
    check: 'Abrí la demo y tocá una chapa para ver su orden. «Taller Rueda Norte» no existe: los clientes, los autos y los montos son inventados.',
    summary: 'Órdenes, turnos, repuestos, cobros y proyección de un taller mecánico, para probar en el navegador.',
    category: 'Sistemas para negocios',
    cover: {
      type: 'image',
      src: 'projects/demo-taller.webp',
      alt: 'Inicio del sistema de un taller inventado, con la plata recuperada en el mes y los vehículos ordenados por etapa',
      width: 1200,
      height: 588,
      fit: 'cover',
    },
    problem: 'Un presupuesto sin respuesta o una deuda vieja se olvidan fácil cuando el taller está lleno de autos.',
    solution: [
      'Los vehículos se ven por etapa: recién llegados, esperan el OK, esperan repuestos, en reparación y listos para retirar.',
      'Un resumen del mes junta los presupuestos retomados, los clientes que volvieron por un aviso y las deudas cobradas.',
      'La proyección tiene en cuenta la inflación y el estante muestra los repuestos.',
      'El asistente responde con cuentas hechas en el navegador, sin mandar datos a una IA de afuera.',
    ],
    stack: ['JavaScript', 'Node.js', 'Cloudflare Pages'],
    results: ['Demo publicada. Los números que muestra son de ejemplo, no resultados de un taller real.'],
    links: [{ label: 'Probar la demo', url: 'https://aparecesistemas.com/ejemplos/sistema-taller/' }],
    shownAt: [
      {
        label: 'Demo del sistema para talleres',
        url: 'https://aparecesistemas.com/ejemplos/sistema-taller/',
        note: 'El sistema con un taller inventado.',
      },
    ],
    sources: [
      {
        label: 'Cloudflare Pages',
        url: 'https://developers.cloudflare.com/pages/',
        note: 'Documentación del servicio donde está publicada.',
      },
    ],
  },
  {
    id: 'inmo3d',
    title: 'Caminar una casa antes de que exista',
    name: 'Inmo3D, recorridos para inmobiliarias',
    status: 'Página y maquetas publicadas',
    kind: 'propio',
    lead: 'A partir de un plano, el comprador camina la propiedad desde el celular, de día o de noche y con o sin muebles.',
    check: 'Entrá a una maqueta y caminala. Las cuatro propiedades son inventadas: las imágenes son ilustrativas y las medidas, aproximadas.',
    summary: 'Recorridos 3D que se abren con un link, para propiedades terminadas o que todavía son un plano.',
    category: 'Apps y tiendas',
    cover: {
      type: 'image',
      src: 'projects/inmo3d.webp',
      alt: 'Casa inventada de una planta vista desde el frente, hecha en 3D',
      width: 1200,
      height: 708,
      fit: 'cover',
    },
    highlight: 'Se abre desde el celular',
    problem: 'Un plano o una casa vacía cuestan de imaginar, y quien vive lejos no puede ir a verla.',
    solution: [
      'Cuatro maquetas para recorrer: una casa, una cabaña, un departamento y un dúplex.',
      'Se puede cambiar entre día y noche, y sacar o poner los muebles.',
      'Funciona en el navegador, con un link y sin instalar nada.',
    ],
    making: {
      decided: ['La primera maqueta es una casa inventada, para no usar planos ni fotos de otros sin permiso.'],
      ai: ['Las casas se construyen en Blender con código hecho con ayuda de la IA.'],
      failed: [
        'En la vista que gira del dúplex quedaban restos del balcón y manchas en el piso. Se volvió a calcular directo en Blender.',
      ],
    },
    stack: ['Blender', 'Python', 'Three.js', 'JavaScript', 'Cloudflare Pages'],
    results: ['Página y cuatro maquetas publicadas.'],
    links: [{ label: 'Recorrer una maqueta', url: 'https://inmo3d.pages.dev' }],
    shownAt: [{ label: 'inmo3d.pages.dev', url: 'https://inmo3d.pages.dev', note: 'La página, con las cuatro maquetas.' }],
    sources: [
      { label: 'Three.js', url: 'https://threejs.org/docs/', note: 'Documentación para mostrar 3D en el navegador.' },
      { label: 'Poly Haven', url: 'https://polyhaven.com/license', note: 'Muebles y texturas de uso libre (CC0).' },
    ],
  },
  {
    id: 'oficina-3d',
    title: 'Ver quién está con qué cuando trabajan varios agentes',
    name: 'Oficina 3D de agentes',
    status: 'Uso propio, en desarrollo',
    kind: 'propio',
    lead: 'La oficina muestra el puesto de cada agente. Esta web enseña seis de los diez, en imágenes con datos inventados.',
    check: 'En la portada, cambiá la luz o elegí una tarea. Los ejemplos de esta web están escritos de antemano: no ejecutan agentes ni mandan mensajes.',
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
    links: [{ label: 'Verla en la portada', url: '#inicio' }],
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
    title: 'No olvidarse de ningún cliente ni escribirle dos veces',
    name: 'CRM con agentes',
    status: 'Uso propio, en desarrollo',
    kind: 'propio',
    lead: 'Las consultas se ordenan en un tablero. Los agentes proponen el paso siguiente y yo decido qué se hace.',
    check: 'Compará el inicio con el tablero. Son capturas reales del sistema con negocios y cifras de prueba: no hay datos de clientes.',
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
    title: 'Empezar el día sabiendo qué es lo importante',
    name: 'Asistentes para el día a día',
    status: 'Uso propio',
    kind: 'propio',
    lead: 'Los asistentes juntan lo pendiente y preparan borradores que reviso antes de usar.',
    check: 'No hay demo pública porque trabaja con correo y tareas personales.',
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

const KIND_ORDER: ProjectKind[] = ['cliente', 'propio', 'contenido']

/** Los proyectos, con los de clientes primero. Dentro de cada grupo se respeta el orden de la lista. */
export const projects: Project[] = KIND_ORDER.flatMap((kind) => projectList.filter((project) => project.kind === kind))

/** Los tres casos que se muestran grandes, en orden. El primero ocupa todo el ancho. */
export const mainCaseIds = ['climatizacion', 'muebleria', 'dona']

/** Los números de TikTok se cargan a mano: al cambiarlos, cambiá también la fecha. */
export const tiktok = {
  url: tiktokUrl,
  handle: '@_que.pasaria.si.3d_',
  measuredOn: '24 de diciembre de 2026',
  facts: [
    '100.500 vistas y 6.180 me gusta en la simulación del asteroide.',
    'Unas 200.000 vistas entre los 8 videos de la cuenta.',
    '858 seguidores.',
  ],
}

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

export const about = {
  opening: 'Soy Gino. Con Aparecé trabajo con negocios de Concordia.',
  paragraphs: [
    'Empiezo por preguntar cómo hacen la tarea hoy. Después diseño y programo una solución con asistentes de IA (Claude Code y Codex), la pruebo y la ajusto con quien la usa.',
    'Haciendo estos proyectos aprendí a armar sistemas nuevos, a entender mejor cómo trabajan las automatizaciones y Claude, y a crear y ordenar proyectos.',
    'En 2027 quiero reforzar matemática, Python e inglés, camino a Ingeniería en Inteligencia Artificial o Ciencia de Datos. Una pregunta que quiero poder responder por mi cuenta: cómo saber si un modelo se equivoca menos que una regla simple.',
  ],
}
