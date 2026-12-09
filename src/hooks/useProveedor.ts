import * as proveedorService from '../services/proveedorService'
import type { DatosProveedor, Proveedor } from '../types/proveedor'
import { ejecutar, useRecurso } from './useRecurso'

/** Perfil profesional del proveedor y su edición. */
export function useProveedor(proveedorId: string) {
  const { datos, cargando, error, recargar } = useRecurso<Proveedor | null>(() => proveedorService.obtener(proveedorId), null, [proveedorId])

  async function actualizar(valores: DatosProveedor) {
    const r = await ejecutar(() => proveedorService.actualizar(proveedorId, valores))
    if (r.ok) recargar()
    return r
  }

  return { proveedor: datos, cargando, error, actualizar }
}
