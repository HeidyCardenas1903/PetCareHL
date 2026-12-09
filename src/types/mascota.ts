export type Especie = 'perro' | 'gato' | 'roedor' | 'ave'

/** Filtro del catálogo: una especie o todas. */
export type FiltroEspecie = 'todas' | Especie

export interface Mascota {
  id: string
  propietarioId: string
  nombre: string
  especie: Especie
  /** Edad en años */
  edad: number
}

export type DatosMascota = Pick<Mascota, 'nombre' | 'especie' | 'edad'>

export const ESPECIES: Especie[] = ['perro', 'gato', 'roedor', 'ave']

/** Nombre en plural, como se muestra en el catálogo. */
export const ETIQUETA_ESPECIE: Record<Especie, string> = {
  perro: 'Perros',
  gato: 'Gatos',
  roedor: 'Roedores',
  ave: 'Aves',
}

/** Nombre en singular, como se muestra junto a cada mascota. */
export const NOMBRE_ESPECIE: Record<Especie, string> = {
  perro: 'Perro',
  gato: 'Gato',
  roedor: 'Roedor',
  ave: 'Ave',
}
