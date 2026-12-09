import * as catalogoService from '../services/catalogoService'
import type { ItemCatalogo } from '../services/catalogoService'
import { useRecurso } from './useRecurso'

/** Datos de un proveedor y sus servicios publicados (ficha pública). */
export function useFichaProveedor(proveedorId: string) {
  const { datos, cargando, error } = useRecurso<ItemCatalogo | null>(() => catalogoService.obtenerFicha(proveedorId), null, [proveedorId])
  return { proveedor: datos?.proveedor ?? null, servicios: datos?.servicios ?? [], cargando, error }
}
