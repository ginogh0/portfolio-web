export interface OfficeAgent {
  id: string
  name: string
  role: string
  does: string
  /** Dónde está sentado en la imagen, en porcentaje del ancho y del alto. */
  x: number
  y: number
}

/** Las posiciones salen de la propia escena 3D: si se cambia la imagen, hay que volver a medirlas. */
export const agents: OfficeAgent[] = [
  {
    id: 'bruno',
    name: 'Bruno',
    role: 'Buscador',
    does: 'Busca clientes nuevos en guías públicas y descarta los que ya están cargados.',
    x: 9.6,
    y: 62.6,
  },
  {
    id: 'vera',
    name: 'Vera',
    role: 'Vendedora',
    does: 'Escribe los mensajes y los presupuestos. Si algo no te convence, lo corrige.',
    x: 14.8,
    y: 45.2,
  },
  {
    id: 'lara',
    name: 'Lara',
    role: 'Tablero',
    does: 'Lee lo último que pasó con cada cliente y propone a qué etapa pasarlo y por qué.',
    x: 22.2,
    y: 61.7,
  },
  {
    id: 'tadeo',
    name: 'Tadeo',
    role: 'Seguimiento',
    does: 'Revisa la agenda y prepara lo que toca mandar hoy.',
    x: 24.7,
    y: 43.3,
  },
  {
    id: 'paz',
    name: 'Paz',
    role: 'Cobranzas',
    does: 'Prepara los mensajes para cobrar lo que quedó pendiente.',
    x: 77.7,
    y: 62.2,
  },
  {
    id: 'julia',
    name: 'Julia',
    role: 'Analista',
    does: 'Lee los números de la semana y cuenta qué significan. Recibe cantidades, nunca nombres ni teléfonos.',
    x: 84,
    y: 44.6,
  },
]
