import type { Usuario } from '../types/usuario'

/** Contraseña de todas las cuentas de demostración. */
export const CONTRASENA_DEMO = 'petcare12345'

/** Cuentas de demostración: propietarios y un acceso profesional por cada proveedor. */
export const usuariosIniciales: Usuario[] = [
  { id: 'u-ana', rol: 'propietario', nombre: 'Ana García', correo: 'ana.garcia@correo.es', contrasena: CONTRASENA_DEMO },
  { id: 'u-pablo', rol: 'propietario', nombre: 'Pablo Ruiz', correo: 'pablo.ruiz@correo.es', contrasena: CONTRASENA_DEMO },
  { id: 'u-laura', rol: 'propietario', nombre: 'Laura Pérez', correo: 'laura.perez@correo.es', contrasena: CONTRASENA_DEMO },
  { id: 'u-olmo', rol: 'proveedor', nombre: 'Dra. Elena Martín', correo: 'agenda@olmo.es', contrasena: CONTRASENA_DEMO, proveedorId: 'p-olmo' },
  { id: 'u-mimo', rol: 'proveedor', nombre: 'Carlos Rey', correo: 'hola@mimo.es', contrasena: CONTRASENA_DEMO, proveedorId: 'p-mimo' },
  { id: 'u-patio', rol: 'proveedor', nombre: 'Sofía Ledesma', correo: 'hola@elpatio.es', contrasena: CONTRASENA_DEMO, proveedorId: 'p-patio' },
  { id: 'u-nido', rol: 'proveedor', nombre: 'Dr. Iván Prado', correo: 'consulta@nidoanimal.es', contrasena: CONTRASENA_DEMO, proveedorId: 'p-nido' },
]
