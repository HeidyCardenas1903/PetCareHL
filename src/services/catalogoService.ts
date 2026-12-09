import type { FiltroEspecie } from '../types/mascota'
import type { Proveedor } from '../types/proveedor'
import type { Servicio } from '../types/servicio'
import { ErrorServicio } from './errores'
import { repositorio } from './repositorio'

export interface ItemCatalogo {
  proveedor: Proveedor
  /** Solo servicios publicados */
  servicios: Servicio[]
}

function serviciosPublicados(proveedorId: string): Servicio[] {
  return repositorio.servicios().filter((s) => s.proveedorId === proveedorId && s.estado === 'publicado')
}

/** Proveedores del catálogo, opcionalmente filtrados por la especie que atienden. */
export async function listar(filtro: FiltroEspecie = 'todas'): Promise<ItemCatalogo[]> {
  return repositorio
    .proveedores()
    .filter((p) => filtro === 'todas' || p.especies.includes(filtro))
    .map((proveedor) => ({ proveedor, servicios: serviciosPublicados(proveedor.id) }))
}

export async function obtenerFicha(proveedorId: string): Promise<ItemCatalogo> {
  const proveedor = repositorio.proveedores().find((p) => p.id === proveedorId)
  if (!proveedor) throw new ErrorServicio('NO_ENCONTRADO', 'No encontramos a este proveedor.')
  return { proveedor, servicios: serviciosPublicados(proveedorId) }
}
