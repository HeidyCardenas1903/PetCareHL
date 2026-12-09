import * as reservaService from '../services/reservaService'
import type { ReservaDetallada } from '../types/reserva'
import { ejecutar, useRecurso } from './useRecurso'

/** Agenda del proveedor: solicitudes recibidas, confirmación y rechazo con motivo. */
export function useAgenda(proveedorId: string) {
  const { datos, cargando, error, recargar } = useRecurso<ReservaDetallada[]>(
    () => reservaService.listarPorProveedor(proveedorId),
    [],
    [proveedorId],
  )

  async function confirmar(id: string) {
    const r = await ejecutar(() => reservaService.confirmar(id))
    recargar() // también tras un error: la agenda pudo cambiar
    return r
  }
  async function rechazar(id: string, motivo: string) {
    const r = await ejecutar(() => reservaService.rechazar(id, motivo))
    if (r.ok) recargar()
    return r
  }

  return {
    reservas: datos,
    pendientes: datos.filter((r) => r.estado === 'pendiente'),
    confirmadas: datos.filter((r) => r.estado === 'confirmada'),
    cargando,
    error,
    confirmar,
    rechazar,
  }
}
