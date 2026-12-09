import * as reservaService from '../services/reservaService'
import type { ReservaDetallada } from '../types/reserva'
import { useRecurso } from './useRecurso'

/** Una solicitud concreta (pantallas de detalle). */
export function useReserva(id: string) {
  const { datos, cargando, error } = useRecurso<ReservaDetallada | null>(() => reservaService.obtener(id), null, [id])
  return { reserva: datos, cargando, error }
}
