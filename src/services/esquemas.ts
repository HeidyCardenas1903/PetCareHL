import { ESPECIES } from '../types/mascota'
import type { Mascota } from '../types/mascota'
import type { Proveedor } from '../types/proveedor'
import type { Reserva } from '../types/reserva'
import type { Servicio } from '../types/servicio'
import type { Usuario } from '../types/usuario'

type Objeto = Record<string, unknown>
const esObjeto = (x: unknown): x is Objeto => typeof x === 'object' && x !== null
const esTexto = (x: unknown): x is string => typeof x === 'string'
const esListaDe = (x: unknown, ok: (v: unknown) => boolean): boolean => Array.isArray(x) && x.every(ok)
const esEspecie = (x: unknown) => ESPECIES.includes(x as Mascota['especie'])

// Guardias de tipo: comprueban que lo leído de localStorage tenga la forma esperada.

export function esUsuario(x: unknown): x is Usuario {
  return esObjeto(x) && esTexto(x.id) && (x.rol === 'propietario' || x.rol === 'proveedor') && esTexto(x.nombre) && esTexto(x.correo) &&
    x.contrasena === undefined && (x.credencial === undefined || (esObjeto(x.credencial) && esTexto(x.credencial.sal) && esTexto(x.credencial.resumen)))
}

export function esMascota(x: unknown): x is Mascota {
  return esObjeto(x) && esTexto(x.id) && esTexto(x.propietarioId) && esTexto(x.nombre) && esEspecie(x.especie) && typeof x.edad === 'number'
}

export function esProveedor(x: unknown): x is Proveedor {
  return (
    esObjeto(x) && esTexto(x.id) && esTexto(x.nombreComercial) && esTexto(x.responsable) && esTexto(x.correo) &&
    esTexto(x.tipoAtencion) && esTexto(x.desde) && esTexto(x.hasta) && esListaDe(x.dias, (d) => typeof d === 'number') && esListaDe(x.especies, esEspecie)
  )
}

export function esServicio(x: unknown): x is Servicio {
  return (
    esObjeto(x) && esTexto(x.id) && esTexto(x.proveedorId) && esTexto(x.nombre) && (x.precio === null || typeof x.precio === 'number') &&
    typeof x.duracion === 'number' && esListaDe(x.especies, esEspecie) && esListaDe(x.dias, (d) => typeof d === 'number') &&
    (x.estado === 'publicado' || x.estado === 'borrador')
  )
}

export function esReserva(x: unknown): x is Reserva {
  return (
    esObjeto(x) && esTexto(x.id) && esTexto(x.servicioId) && esTexto(x.proveedorId) && esTexto(x.propietarioId) && esTexto(x.mascotaId) &&
    esTexto(x.fecha) && esTexto(x.hora) && typeof x.duracion === 'number' && (x.estado === 'pendiente' || x.estado === 'confirmada' || x.estado === 'rechazada')
  )
}
