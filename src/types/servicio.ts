import type { Especie } from './mascota'

export type EstadoServicio = 'publicado' | 'borrador'

/** Un servicio del catálogo de un proveedor. */
export interface Servicio {
  id: string
  proveedorId: string
  nombre: string
  descripcion: string
  /** Precio orientativo en EUR; null si aún no se ha definido (solo en borradores) */
  precio: number | null
  /** Duración en minutos: también es el tamaño de cada franja horaria */
  duracion: number
  especies: Especie[]
  dias: number[]
  desde: string
  hasta: string
  estado: EstadoServicio
}

/** Lo que el proveedor escribe en el formulario "Publicar servicio". */
export type DatosServicio = Omit<Servicio, 'id' | 'proveedorId' | 'estado'>
