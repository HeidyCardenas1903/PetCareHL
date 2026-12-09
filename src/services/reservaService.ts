import type { Franja, DatosReserva, Reserva, ReservaDetallada } from '../types/reserva'
import type { Servicio } from '../types/servicio'
import { aMinutos, deMinutos, diaSemana, hoyISO } from '../utils/fechas'
import { ErrorServicio } from './errores'
import { repositorio } from './repositorio'

const solapan = (inicioA: number, durA: number, inicioB: number, durB: number) =>
  inicioA < inicioB + durB && inicioB < inicioA + durA

/** Horas de inicio posibles de un servicio: desde la apertura, cada `duracion` minutos. */
export function horasDelServicio(servicio: Servicio): string[] {
  const horas: string[] = []
  const fin = aMinutos(servicio.hasta)
  for (let t = aMinutos(servicio.desde); t + servicio.duracion <= fin; t += servicio.duracion) horas.push(deMinutos(t))
  return horas
}

/** ¿Hay otra reserva CONFIRMADA del mismo proveedor que ocupe ese tramo? */
function estaOcupado(reservas: Reserva[], proveedorId: string, fecha: string, hora: string, duracion: number, ignorarId?: string): boolean {
  return reservas.some(
    (r) =>
      r.id !== ignorarId &&
      r.estado === 'confirmada' &&
      r.proveedorId === proveedorId &&
      r.fecha === fecha &&
      solapan(aMinutos(r.hora), r.duracion, aMinutos(hora), duracion),
  )
}

function ordenar(a: ReservaDetallada, b: ReservaDetallada): number {
  const prioridad = { pendiente: 0, confirmada: 1, rechazada: 2 }
  return prioridad[a.estado] - prioridad[b.estado] || `${a.fecha}${a.hora}`.localeCompare(`${b.fecha}${b.hora}`)
}

function detallar(reservas: Reserva[]): ReservaDetallada[] {
  const servicios = repositorio.servicios()
  const proveedores = repositorio.proveedores()
  const mascotas = repositorio.mascotas()
  const usuarios = repositorio.usuarios()
  return reservas
    .map((r) => {
      const servicio = servicios.find((s) => s.id === r.servicioId)
      const mascota = mascotas.find((m) => m.id === r.mascotaId)
      return {
        ...r,
        servicioNombre: servicio?.nombre ?? 'Servicio eliminado',
        proveedorNombre: proveedores.find((p) => p.id === r.proveedorId)?.nombreComercial ?? 'Proveedor',
        mascotaNombre: mascota?.nombre ?? 'Mascota eliminada',
        mascotaEspecie: mascota?.especie ?? null,
        propietarioNombre: usuarios.find((u) => u.id === r.propietarioId)?.nombre ?? 'Propietario',
        precio: servicio?.precio ?? null,
      }
    })
    .sort(ordenar)
}

export async function listarPorPropietario(propietarioId: string): Promise<ReservaDetallada[]> {
  return detallar(repositorio.reservas().filter((r) => r.propietarioId === propietarioId))
}

export async function listarPorProveedor(proveedorId: string): Promise<ReservaDetallada[]> {
  return detallar(repositorio.reservas().filter((r) => r.proveedorId === proveedorId))
}

export async function obtener(id: string): Promise<ReservaDetallada> {
  const reserva = repositorio.reservas().find((r) => r.id === id)
  if (!reserva) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos esa solicitud.')
  return detallar([reserva])[0]
}

/**
 * Franjas de un día para un servicio. No están disponibles: días sin atención, horas pasadas
 * y tramos que ya ocupa una reserva confirmada del proveedor.
 */
export async function franjasDisponibles(servicioId: string, fecha: string, ahora: Date = new Date()): Promise<Franja[]> {
  const servicio = repositorio.servicios().find((s) => s.id === servicioId)
  if (!servicio) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos ese servicio.')
  const reservas = repositorio.reservas()
  const hoy = hoyISO()
  const minutosAhora = ahora.getHours() * 60 + ahora.getMinutes()
  const atiende = servicio.dias.includes(diaSemana(fecha)) && fecha >= hoy
  return horasDelServicio(servicio).map((hora) => ({
    hora,
    disponible:
      atiende &&
      !(fecha === hoy && aMinutos(hora) <= minutosAhora) &&
      !estaOcupado(reservas, servicio.proveedorId, fecha, hora, servicio.duracion),
  }))
}

/** Crea una solicitud PENDIENTE. El horario no se bloquea hasta que el proveedor confirme. */
export async function crear(propietarioId: string, datos: DatosReserva): Promise<Reserva> {
  const servicio = repositorio.servicios().find((s) => s.id === datos.servicioId && s.estado === 'publicado')
  if (!servicio) throw new ErrorServicio('NO_ENCONTRADO', 'Este servicio ya no está disponible.')
  const mascota = repositorio.mascotas().find((m) => m.id === datos.mascotaId && m.propietarioId === propietarioId)
  if (!mascota) throw new ErrorServicio('VALIDACION', 'Selecciona una de tus mascotas.', { mascota: 'Selecciona una de tus mascotas.' })
  if (!servicio.especies.includes(mascota.especie)) {
    throw new ErrorServicio('ESPECIE_NO_ADMITIDA', `Este servicio no atiende a ${mascota.nombre}. Elige otro servicio.`)
  }
  if (!datos.fecha || !datos.hora) throw new ErrorServicio('VALIDACION', 'Elige un día y una hora.', { franja: 'Elige un día y una hora.' })
  if (!horasDelServicio(servicio).includes(datos.hora) || !servicio.dias.includes(diaSemana(datos.fecha)) || datos.fecha < hoyISO()) {
    throw new ErrorServicio('HORARIO_NO_VALIDO', 'Esa franja no está disponible. Elige otra.')
  }
  const reservas = repositorio.reservas()
  if (estaOcupado(reservas, servicio.proveedorId, datos.fecha, datos.hora, servicio.duracion)) {
    throw new ErrorServicio('HORARIO_OCUPADO', `Otra reserva acaba de ocupar las ${datos.hora}. Elige una nueva franja antes de enviar tu solicitud.`)
  }
  const nueva: Reserva = {
    id: crypto.randomUUID(),
    servicioId: servicio.id,
    proveedorId: servicio.proveedorId,
    propietarioId,
    mascotaId: mascota.id,
    fecha: datos.fecha,
    hora: datos.hora,
    duracion: servicio.duracion,
    estado: 'pendiente',
  }
  repositorio.guardarReservas([...reservas, nueva])
  return nueva
}

function buscarPendiente(reservas: Reserva[], id: string): Reserva {
  const reserva = reservas.find((r) => r.id === id)
  if (!reserva) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos esa solicitud.')
  if (reserva.estado !== 'pendiente') throw new ErrorServicio('ESTADO_NO_VALIDO', 'Esta solicitud ya fue respondida.')
  return reserva
}

/** Confirma la solicitud y bloquea la franja para otras solicitudes. */
export async function confirmar(id: string): Promise<Reserva> {
  const reservas = repositorio.reservas()
  const reserva = buscarPendiente(reservas, id)
  if (estaOcupado(reservas, reserva.proveedorId, reserva.fecha, reserva.hora, reserva.duracion, id)) {
    throw new ErrorServicio('HORARIO_OCUPADO', 'Ese horario ya está ocupado por otra reserva confirmada.')
  }
  const confirmada: Reserva = { ...reserva, estado: 'confirmada' }
  repositorio.guardarReservas(reservas.map((r) => (r.id === id ? confirmada : r)))
  return confirmada
}

/** Rechaza la solicitud; el motivo es obligatorio y lo verá el propietario. La franja vuelve a quedar libre. */
export async function rechazar(id: string, motivo: string): Promise<Reserva> {
  if (motivo.trim() === '') throw new ErrorServicio('MOTIVO_OBLIGATORIO', 'Indica el motivo del rechazo.')
  const reservas = repositorio.reservas()
  const reserva = buscarPendiente(reservas, id)
  const rechazada: Reserva = { ...reserva, estado: 'rechazada', motivoRechazo: motivo.trim() }
  repositorio.guardarReservas(reservas.map((r) => (r.id === id ? rechazada : r)))
  return rechazada
}
