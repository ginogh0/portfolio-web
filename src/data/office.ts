/**
 * La oficina de la portada y «¿Qué te quita tiempo?».
 *
 * Cada agente tiene su dirección: con `id: 'vera'` queda en «#puesto/vera».
 * Los ejemplos están escritos a mano para esta web. No salen del CRM, no usan IA en vivo y no mandan nada.
 * Acá nunca van nombres, teléfonos ni datos de clientes reales.
 */

export interface OfficeAgent {
  id: string
  name: string
  role: string
  does: string
  /** Dónde está sentado en la imagen, en porcentaje del ancho y del alto. */
  x: number
  y: number
  /** La tarea del visitante que atiende este puesto. */
  task: string
  /** Un caso inventado. */
  situation: string
  /** Lo que prepara el agente. */
  proposal: string
  /** Lo que queda en manos de Gino. */
  decision: string
  /** Mensaje listo para que el visitante lo copie y lo mande por Instagram. */
  message: string
}

const greeting = 'Hola Gino, vi tu portafolio.'
const closing = '¿Me contás cómo lo resolverías y qué necesitás saber de mi negocio?'

/**
 * El orden de la lista es el orden de los botones.
 * Las posiciones salen de la propia escena 3D: si se cambia la imagen, hay que volver a medirlas.
 */
export const agents: OfficeAgent[] = [
  {
    id: 'paz',
    name: 'Paz',
    role: 'Cobranzas',
    does: 'Prepara los mensajes para cobrar lo que quedó pendiente.',
    x: 77.7,
    y: 62.2,
    task: 'Cobrar lo pendiente',
    situation: 'Una cuota figura como pendiente desde hace diez días.',
    proposal:
      'Antes de escribir, revisá si hay un pago reciente sin anotar. Si sigue pendiente, este es el recordatorio: «Hola, ¿cómo va? Te escribo por la cuota de este mes, que nos figura pendiente. Si ya la pagaste, avisame y lo corrijo».',
    decision: 'Miro los movimientos y decido si el recordatorio sale, y cuándo. Paz no le escribe a nadie.',
    message: `${greeting} Lo que más tiempo me lleva es cobrar lo que queda pendiente. ${closing}`,
  },
  {
    id: 'vera',
    name: 'Vera',
    role: 'Vendedora',
    does: 'Escribe los mensajes y los presupuestos. Si algo no convence, lo corrige.',
    x: 14.8,
    y: 45.2,
    task: 'Armar presupuestos',
    situation: 'Un comercio pide precio para mostrar su catálogo en internet.',
    proposal:
      'Borrador de respuesta: «¡Hola! Para pasarte un presupuesto justo necesito dos datos: cuántos productos querés mostrar y cómo recibís hoy los pedidos».',
    decision: 'Reviso qué entra y qué no antes de poner un precio. El borrador no se manda solo: lo corrijo o lo descarto.',
    message: `${greeting} Lo que más tiempo me lleva es armar presupuestos. ${closing}`,
  },
  {
    id: 'lara',
    name: 'Lara',
    role: 'Tablero',
    does: 'Lee lo último que pasó con cada cliente y propone a qué etapa pasarlo y por qué.',
    x: 22.2,
    y: 61.7,
    task: 'Seguir las consultas',
    situation: 'Alguien contestó una propuesta, pero todavía no dijo que sí.',
    proposal:
      'Pasaría la consulta de «Propuesta enviada» a «En conversación». Hay una respuesta, pero el presupuesto no está aceptado.',
    decision: 'Leo el mensaje original y confirmo o descarto el cambio. Si alguien no contestó, no se le insiste.',
    message: `${greeting} Lo que más tiempo me lleva es seguir las consultas y acordarme de en qué quedó cada una. ${closing}`,
  },
  {
    id: 'tadeo',
    name: 'Tadeo',
    role: 'Seguimiento',
    does: 'Revisa la agenda y prepara lo que toca mandar hoy.',
    x: 24.7,
    y: 43.3,
    task: 'Agenda y visitas',
    situation: 'Hay una visita confirmada para mañana a la mañana.',
    proposal:
      'Hoy toca confirmar la dirección y el horario. Dejo listo el recordatorio: «Hola, te confirmo la visita de mañana a las 10. ¿Seguimos con ese horario?».',
    decision: 'Verifico lo que se acordó antes de mandar nada. Si cambió el día, lo corrijo yo.',
    message: `${greeting} Lo que más tiempo me lleva es ordenar la agenda y las visitas. ${closing}`,
  },
  {
    id: 'bruno',
    name: 'Bruno',
    role: 'Buscador',
    does: 'Busca clientes nuevos en guías públicas y descarta los que ya están cargados.',
    x: 9.6,
    y: 62.6,
    task: 'Buscar clientes',
    situation: 'Un negocio aparece dos veces en un listado público, con nombres parecidos.',
    proposal: 'Hay dos entradas que parecen el mismo negocio. Revisá si coinciden la dirección y el rubro antes de sumarlo.',
    decision: 'Compruebo la coincidencia y decido si corresponde cargarlo. Bruno busca, pero no escribe ni contacta.',
    message: `${greeting} Lo que más tiempo me lleva es buscar clientes nuevos. ${closing}`,
  },
  {
    id: 'julia',
    name: 'Julia',
    role: 'Analista',
    does: 'Lee los números de la semana y cuenta qué significan. Recibe cantidades, nunca nombres ni teléfonos.',
    x: 84,
    y: 44.6,
    task: 'Entender los números',
    situation: 'En una semana inventada hubo 8 consultas y 2 pedidos.',
    proposal:
      'Dos de ocho consultas terminaron en pedido: es un 25 %. Con una sola semana no alcanza para hablar de tendencia.',
    decision: 'Verifico cómo se contó cada pedido y contra qué período se compara antes de sacar una conclusión.',
    message: `${greeting} Lo que más me cuesta es entender mis números. ${closing}`,
  },
]
