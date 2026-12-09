import type { Especie } from './mascota'
import type { TipoAtencion } from './usuario'

/** Perfil profesional público de un proveedor. */
export interface Proveedor {
  id: string
  nombreComercial: string
  responsable: string
  correo: string
  tipoAtencion: TipoAtencion
  /** Frase corta para las tarjetas del catálogo */
  resumen: string
  /** Descripción larga para la ficha */
  descripcion: string
  /** Días de atención: 1 = lunes … 7 = domingo */
  dias: number[]
  desde: string // 'HH:MM'
  hasta: string // 'HH:MM'
  especies: Especie[]
  foto: string
}

export type DatosProveedor = Pick<
  Proveedor,
  'nombreComercial' | 'responsable' | 'tipoAtencion' | 'resumen' | 'descripcion' | 'dias' | 'desde' | 'hasta' | 'especies'
>
