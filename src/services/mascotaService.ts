import type { DatosMascota, Mascota } from '../types/mascota'
import { validarMascota } from '../utils/validacionesDominio'
import { ErrorServicio, lanzarSiHayErrores } from './errores'
import { repositorio } from './repositorio'

const limpiar = (d: DatosMascota): DatosMascota => ({ nombre: d.nombre.trim(), especie: d.especie, edad: d.edad })

export async function listarPorPropietario(propietarioId: string): Promise<Mascota[]> {
  return repositorio.mascotas().filter((m) => m.propietarioId === propietarioId)
}

export async function crear(propietarioId: string, datos: DatosMascota): Promise<Mascota> {
  lanzarSiHayErrores(validarMascota(datos))
  const nueva: Mascota = { id: crypto.randomUUID(), propietarioId, ...limpiar(datos) }
  repositorio.guardarMascotas([...repositorio.mascotas(), nueva])
  return nueva
}

export async function actualizar(id: string, datos: DatosMascota): Promise<Mascota> {
  lanzarSiHayErrores(validarMascota(datos))
  const mascotas = repositorio.mascotas()
  const actual = mascotas.find((m) => m.id === id)
  if (!actual) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos esa mascota.')
  const nueva = { ...actual, ...limpiar(datos) }
  repositorio.guardarMascotas(mascotas.map((m) => (m.id === id ? nueva : m)))
  return nueva
}

/** No se puede eliminar una mascota con reservas pendientes o confirmadas. */
export async function eliminar(id: string): Promise<void> {
  const activas = repositorio.reservas().some((r) => r.mascotaId === id && r.estado !== 'rechazada')
  if (activas) {
    throw new ErrorServicio('CON_RESERVAS', 'Esta mascota tiene reservas activas. Espera a que se resuelvan antes de eliminarla.')
  }
  repositorio.guardarMascotas(repositorio.mascotas().filter((m) => m.id !== id))
}
