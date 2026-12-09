import * as mascotaService from '../services/mascotaService'
import type { DatosMascota, Mascota } from '../types/mascota'
import { ejecutar, useRecurso } from './useRecurso'

/** Mascotas de un propietario y su CRUD. */
export function useMascotas(propietarioId: string) {
  const { datos, cargando, error, recargar } = useRecurso<Mascota[]>(
    () => mascotaService.listarPorPropietario(propietarioId),
    [],
    [propietarioId],
  )

  async function crear(valores: DatosMascota) {
    const r = await ejecutar(() => mascotaService.crear(propietarioId, valores))
    if (r.ok) recargar()
    return r
  }
  async function actualizar(id: string, valores: DatosMascota) {
    const r = await ejecutar(() => mascotaService.actualizar(id, valores))
    if (r.ok) recargar()
    return r
  }
  async function eliminar(id: string) {
    const r = await ejecutar(() => mascotaService.eliminar(id))
    if (r.ok) recargar()
    return r
  }

  return { mascotas: datos, cargando, error, crear, actualizar, eliminar }
}
