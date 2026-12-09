import * as servicioService from '../services/servicioService'
import type { DatosServicio, EstadoServicio, Servicio } from '../types/servicio'
import { ejecutar, useRecurso } from './useRecurso'

/** Catálogo del proveedor: crear, editar, publicar, guardar borradores y eliminar. */
export function useServiciosProveedor(proveedorId: string) {
  const { datos, cargando, error, recargar } = useRecurso<Servicio[]>(() => servicioService.listarPorProveedor(proveedorId), [], [proveedorId])

  async function crear(valores: DatosServicio, estado: EstadoServicio) {
    const r = await ejecutar(() => servicioService.crear(proveedorId, valores, estado))
    if (r.ok) recargar()
    return r
  }
  async function actualizar(id: string, valores: DatosServicio, estado?: EstadoServicio) {
    const r = await ejecutar(() => servicioService.actualizar(id, valores, estado))
    if (r.ok) recargar()
    return r
  }
  async function publicar(id: string) {
    const r = await ejecutar(() => servicioService.publicar(id))
    if (r.ok) recargar()
    return r
  }
  async function eliminar(id: string) {
    const r = await ejecutar(() => servicioService.eliminar(id))
    if (r.ok) recargar()
    return r
  }

  return { servicios: datos, cargando, error, crear, actualizar, publicar, eliminar }
}
