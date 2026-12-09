export type EstadoReserva = 'pendiente' | 'confirmada' | 'rechazada'

export interface Reserva {
  id: string
  servicioId: string
  proveedorId: string
  propietarioId: string
  mascotaId: string
  /** 'AAAA-MM-DD' */
  fecha: string
  /** 'HH:MM' */
  hora: string
  duracion: number
  estado: EstadoReserva
  /** Solo cuando estado = 'rechazada' */
  motivoRechazo?: string
}

export type DatosReserva = Pick<Reserva, 'servicioId' | 'mascotaId' | 'fecha' | 'hora'>

/** Una franja de la lista "Horarios disponibles". */
export interface Franja {
  hora: string
  disponible: boolean
}

export const ETIQUETA_ESTADO: Record<EstadoReserva, string> = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  rechazada: 'Rechazada',
}

export const MOTIVOS_RECHAZO = [
  'Cambio en la agenda',
  'No atendemos esa especie',
  'Horario no disponible',
  'Otro motivo',
] as const

import type { Especie } from './mascota'

/** Una reserva con los nombres ya resueltos, lista para mostrarse en pantalla. */
export interface ReservaDetallada extends Reserva {
  servicioNombre: string
  proveedorNombre: string
  mascotaNombre: string
  mascotaEspecie: Especie | null
  propietarioNombre: string
  precio: number | null
}
