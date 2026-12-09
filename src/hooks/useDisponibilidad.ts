import * as reservaService from '../services/reservaService'
import type { Franja } from '../types/reserva'
import { useRecurso } from './useRecurso'

/** Franjas horarias de un servicio en una fecha (las confirmadas aparecen bloqueadas). */
export function useDisponibilidad(servicioId: string, fecha: string) {
  const { datos, cargando, error, recargar } = useRecurso<Franja[]>(() => reservaService.franjasDisponibles(servicioId, fecha), [], [servicioId, fecha])
  return { franjas: datos, cargando, error, recargar }
}
