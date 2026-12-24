/** Reglas de la demo del agente. Copian las prioridades del agente real, que decide con un modelo de IA. */

export const SITUATIONS = {
  contesto: 'Contestó y espera respuesta',
  'pidio-tiempo': 'Pidió que le escriban hoy',
  'sin-respuesta': 'No contesta hace 5 días',
  reciente: 'Le escribí ayer',
  'no-escribir': 'Pidió que no le escriban',
} as const

export type Situation = keyof typeof SITUATIONS

export interface Contact {
  id: string
  name: string
  interest: string
  situation: Situation
}

interface Rule {
  /** 0 = hoy no se le escribe. */
  priority: number
  reason: string
  message?: (contact: Contact) => string
}

const RULES: Record<Situation, Rule> = {
  contesto: {
    priority: 3,
    reason: 'contestó y nadie tiene que quedar esperando',
    message: ({ name, interest }) =>
      `¡Hola! Gracias por responder. Sobre ${interest} para ${name}: ¿te sirve que lo veamos hoy y te cuento cómo sería?`,
  },
  'pidio-tiempo': {
    priority: 2,
    reason: 'quedamos en hablar hoy',
    message: ({ name, interest }) =>
      `¡Hola! Quedamos en hablar hoy por ${interest} para ${name}. ¿Pudiste pensarlo o te ayudo con alguna duda?`,
  },
  'sin-respuesta': {
    priority: 1,
    reason: 'pasaron 5 días, alcanza para un único recordatorio',
    message: ({ name, interest }) =>
      `¡Hola! Te escribo una vez más por ${interest} para ${name}. Si no es el momento, no hay problema.`,
  },
  reciente: { priority: 0, reason: 'le escribí ayer, hay que darle tiempo' },
  'no-escribir': { priority: 0, reason: 'pidió que no le escriban y eso se respeta' },
}

export interface Review {
  contact: Contact
  reason: string
  canWrite: boolean
}

export interface Decision {
  reviews: Review[]
  chosen: Contact | null
  reason: string
  message: string
}

export function decide(contacts: Contact[]): Decision {
  const reviews = contacts.map((contact) => {
    const { priority, reason } = RULES[contact.situation]
    return { contact, reason, canWrite: priority > 0 }
  })

  let chosen: Contact | null = null
  for (const contact of contacts) {
    const best = chosen ? RULES[chosen.situation].priority : 0
    if (RULES[contact.situation].priority > best) chosen = contact
  }

  if (!chosen) {
    return { reviews, chosen, reason: 'Hoy no conviene escribirle a nadie.', message: '' }
  }
  const rule = RULES[chosen.situation]
  return { reviews, chosen, reason: rule.reason, message: rule.message?.(chosen) ?? '' }
}
