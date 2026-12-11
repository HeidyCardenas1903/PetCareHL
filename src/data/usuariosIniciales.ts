import type { Rol, Usuario } from '../types/usuario'

/**
 * Cuentas de demostración: propietarios y un acceso profesional por cada proveedor.
 * No tienen contraseña: se entra con los botones de «Acceso de demostración» del login.
 */
export const usuariosIniciales: Usuario[] = [
  { id: 'u-ana', rol: 'propietario', nombre: 'Ana García', correo: 'ana.garcia@correo.es' },
  { id: 'u-pablo', rol: 'propietario', nombre: 'Pablo Ruiz', correo: 'pablo.ruiz@correo.es' },
  { id: 'u-laura', rol: 'propietario', nombre: 'Laura Pérez', correo: 'laura.perez@correo.es' },
  { id: 'u-olmo', rol: 'proveedor', nombre: 'Dra. Elena Martín', correo: 'agenda@olmo.es', proveedorId: 'p-olmo' },
  { id: 'u-mimo', rol: 'proveedor', nombre: 'Carlos Rey', correo: 'hola@mimo.es', proveedorId: 'p-mimo' },
  { id: 'u-patio', rol: 'proveedor', nombre: 'Sofía Ledesma', correo: 'hola@elpatio.es', proveedorId: 'p-patio' },
  { id: 'u-nido', rol: 'proveedor', nombre: 'Dr. Iván Prado', correo: 'consulta@nidoanimal.es', proveedorId: 'p-nido' },
]

/** Cuenta que abre cada botón de acceso de demostración. */
export const CUENTA_DEMO: Record<Rol, string> = { propietario: 'u-ana', proveedor: 'u-olmo' }
