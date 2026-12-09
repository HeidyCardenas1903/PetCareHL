import type { DatosProveedor, Proveedor } from '../types/proveedor'
import { validarProveedor } from '../utils/validacionesDominio'
import { ErrorServicio, lanzarSiHayErrores } from './errores'
import { repositorio } from './repositorio'

export async function listar(): Promise<Proveedor[]> {
  return repositorio.proveedores()
}

export async function obtener(id: string): Promise<Proveedor> {
  const proveedor = repositorio.proveedores().find((p) => p.id === id)
  if (!proveedor) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos a este proveedor.')
  return proveedor
}

export async function actualizar(id: string, datos: DatosProveedor): Promise<Proveedor> {
  lanzarSiHayErrores(validarProveedor(datos))
  const proveedores = repositorio.proveedores()
  const actual = proveedores.find((p) => p.id === id)
  if (!actual) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos a este proveedor.')
  const nuevo: Proveedor = {
    ...actual,
    ...datos,
    nombreComercial: datos.nombreComercial.trim(),
    responsable: datos.responsable.trim(),
  }
  repositorio.guardarProveedores(proveedores.map((p) => (p.id === id ? nuevo : p)))
  return nuevo
}
