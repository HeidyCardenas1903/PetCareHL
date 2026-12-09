import * as reservaService from '../services/reservaService'
import type { DatosReserva, ReservaDetallada } from '../types/reserva'
import { ejecutar, useRecurso } from './useRecurso'

/** Solicitudes del propietario y envío de nuevas solicitudes. */
export function useReservasPropietario(propietarioId: string) {
  const { datos, cargando, error, recargar } = useRecurso<ReservaDetallada[]>(
    () => reservaService.listarPorPropietario(propietarioId),
    [],
    [propietarioId],
  )

  async function solicitar(valores: DatosReserva) {
    const r = await ejecutar(() => reservaService.crear(propietarioId, valores))
    if (r.ok) recargar()
    return r
  }

  return { reservas: datos, cargando, error, solicitar }
}
