import type { Reserva } from '../types/reserva'
import { siguienteDiaHabil, sumarDias } from '../utils/fechas'

/**
 * Reservas de demostración. Las fechas se calculan a partir de "hoy" para que
 * siempre haya solicitudes por revisar en la agenda del proveedor.
 */
export function crearReservasIniciales(hoy: string): Reserva[] {
  const dia1 = siguienteDiaHabil(sumarDias(hoy, 1))
  const dia2 = siguienteDiaHabil(sumarDias(dia1, 1))
  return [
    { id: 'r-1', servicioId: 's-consulta', proveedorId: 'p-olmo', propietarioId: 'u-ana', mascotaId: 'm-luna', fecha: dia1, hora: '10:30', duracion: 30, estado: 'pendiente' },
    { id: 'r-2', servicioId: 's-vacuna', proveedorId: 'p-olmo', propietarioId: 'u-pablo', mascotaId: 'm-toby', fecha: dia1, hora: '11:00', duracion: 30, estado: 'pendiente' },
    { id: 'r-3', servicioId: 's-consulta', proveedorId: 'p-olmo', propietarioId: 'u-laura', mascotaId: 'm-nala', fecha: dia1, hora: '11:30', duracion: 30, estado: 'pendiente' },
    { id: 'r-4', servicioId: 's-vacuna', proveedorId: 'p-olmo', propietarioId: 'u-ana', mascotaId: 'm-milo', fecha: dia2, hora: '10:00', duracion: 30, estado: 'confirmada' },
    {
      id: 'r-5',
      servicioId: 's-consulta',
      proveedorId: 'p-olmo',
      propietarioId: 'u-ana',
      mascotaId: 'm-luna',
      fecha: '2026-11-12',
      hora: '10:30',
      duracion: 30,
      estado: 'rechazada',
      motivoRechazo: 'No pudimos atender a Luna en ese horario por un cambio en la agenda. Puedes solicitar otra franja.',
    },
  ]
}
