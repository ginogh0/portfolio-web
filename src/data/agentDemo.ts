import type { Contact } from '../lib/agent.ts'

/** Negocios inventados para la demo del agente. Nunca poner acá contactos reales. */
export const demoContacts: Contact[] = [
  { id: 'panaderia', name: 'Panadería La Espiga', interest: 'la página con pedidos', situation: 'sin-respuesta' },
  { id: 'veterinaria', name: 'Veterinaria Huellas', interest: 'el sistema de turnos', situation: 'contesto' },
  { id: 'gimnasio', name: 'Gimnasio Impulso', interest: 'el control de cuotas', situation: 'pidio-tiempo' },
  { id: 'libreria', name: 'Librería Papel', interest: 'el catálogo online', situation: 'reciente' },
]
