import { mascotasIniciales } from '../data/mascotasIniciales'
import { proveedoresIniciales } from '../data/proveedoresIniciales'
import { crearReservasIniciales } from '../data/reservasIniciales'
import { serviciosIniciales } from '../data/serviciosIniciales'
import { usuariosIniciales } from '../data/usuariosIniciales'
import type { Mascota } from '../types/mascota'
import type { Proveedor } from '../types/proveedor'
import type { Reserva } from '../types/reserva'
import type { Servicio } from '../types/servicio'
import type { Usuario } from '../types/usuario'
import { hoyISO } from '../utils/fechas'
import { CLAVES, guardarColeccion, guardarTexto, leerColeccion, leerTexto } from './almacenamiento'
import { esMascota, esProveedor, esReserva, esServicio, esUsuario } from './esquemas'

/** Versiones anteriores guardaban la contraseña en claro: si se encuentra, se borra del navegador. */
function usuariosGuardados(): Usuario[] {
  if (leerTexto(CLAVES.usuarios)?.includes('"contrasena"')) guardarTexto(CLAVES.usuarios, null)
  return leerColeccion<Usuario>(CLAVES.usuarios, usuariosIniciales, esUsuario)
}

/**
 * FUENTE DE DATOS: es lo único que sabe que los datos viven en localStorage.
 * Si mañana hay un backend, solo cambian estas funciones (por peticiones HTTP).
 */
export const repositorio = {
  usuarios: usuariosGuardados,
  guardarUsuarios: (datos: Usuario[]) => guardarColeccion(CLAVES.usuarios, datos),

  mascotas: () => leerColeccion<Mascota>(CLAVES.mascotas, mascotasIniciales, esMascota),
  guardarMascotas: (datos: Mascota[]) => guardarColeccion(CLAVES.mascotas, datos),

  proveedores: () => leerColeccion<Proveedor>(CLAVES.proveedores, proveedoresIniciales, esProveedor),
  guardarProveedores: (datos: Proveedor[]) => guardarColeccion(CLAVES.proveedores, datos),

  servicios: () => leerColeccion<Servicio>(CLAVES.servicios, serviciosIniciales, esServicio),
  guardarServicios: (datos: Servicio[]) => guardarColeccion(CLAVES.servicios, datos),

  reservas: () => leerColeccion<Reserva>(CLAVES.reservas, crearReservasIniciales(hoyISO()), esReserva),
  guardarReservas: (datos: Reserva[]) => guardarColeccion(CLAVES.reservas, datos),

  idSesion: () => leerTexto(CLAVES.sesion),
  guardarIdSesion: (id: string | null) => guardarTexto(CLAVES.sesion, id),
}
