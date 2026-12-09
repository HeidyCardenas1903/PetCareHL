import type { DatosServicio, EstadoServicio, Servicio } from '../types/servicio'
import { validarServicio } from '../utils/validacionesDominio'
import { ErrorServicio, lanzarSiHayErrores } from './errores'
import { repositorio } from './repositorio'

export async function listarPorProveedor(proveedorId: string): Promise<Servicio[]> {
  return repositorio.servicios().filter((s) => s.proveedorId === proveedorId)
}

export async function obtener(id: string): Promise<Servicio> {
  const servicio = repositorio.servicios().find((s) => s.id === id)
  if (!servicio) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos ese servicio.')
  return servicio
}

const limpiar = (d: DatosServicio): DatosServicio => ({ ...d, nombre: d.nombre.trim(), descripcion: d.descripcion.trim() })

/** Crea un servicio publicado o un borrador. Un borrador solo exige el nombre. */
export async function crear(proveedorId: string, datos: DatosServicio, estado: EstadoServicio): Promise<Servicio> {
  lanzarSiHayErrores(validarServicio(datos, estado === 'publicado'))
  const nuevo: Servicio = { id: crypto.randomUUID(), proveedorId, ...limpiar(datos), estado }
  repositorio.guardarServicios([...repositorio.servicios(), nuevo])
  return nuevo
}

/** Actualiza un servicio. Al pasar `estado` también puede publicarlo o volverlo borrador. */
export async function actualizar(id: string, datos: DatosServicio, estado?: EstadoServicio): Promise<Servicio> {
  const servicios = repositorio.servicios()
  const actual = servicios.find((s) => s.id === id)
  if (!actual) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos ese servicio.')
  const nuevoEstado = estado ?? actual.estado
  lanzarSiHayErrores(validarServicio(datos, nuevoEstado === 'publicado'))
  const nuevo: Servicio = { ...actual, ...limpiar(datos), estado: nuevoEstado }
  repositorio.guardarServicios(servicios.map((s) => (s.id === id ? nuevo : s)))
  return nuevo
}

/** Publica un borrador existente (exige que esté completo). */
export async function publicar(id: string): Promise<Servicio> {
  const actual = await obtener(id)
  const { id: _id, proveedorId: _p, estado: _e, ...datos } = actual
  return actualizar(id, datos, 'publicado')
}

/** No se elimina un servicio con reservas pendientes o confirmadas. */
export async function eliminar(id: string): Promise<void> {
  const activas = repositorio.reservas().some((r) => r.servicioId === id && r.estado !== 'rechazada')
  if (activas) {
    throw new ErrorServicio('CON_RESERVAS', 'Este servicio tiene reservas activas. Resuélvelas antes de eliminarlo.')
  }
  repositorio.guardarServicios(repositorio.servicios().filter((s) => s.id !== id))
}
