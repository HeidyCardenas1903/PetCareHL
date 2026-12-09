/** Los dos perfiles de la aplicación. */
export type Rol = 'propietario' | 'proveedor'

/** Cuenta de acceso. Si es proveedor, proveedorId apunta a su perfil profesional. */
export interface Usuario {
  id: string
  rol: Rol
  nombre: string
  correo: string
  /** Solo demostración: en un backend real nunca se guarda la contraseña en claro. */
  contrasena: string
  proveedorId?: string
}

/** Datos del formulario de registro (propietario o proveedor). */
export interface DatosRegistro {
  rol: Rol
  nombre: string
  correo: string
  contrasena: string
  /** Solo proveedores */
  nombreComercial?: string
  responsable?: string
  tipoAtencion?: TipoAtencion
}

export type TipoAtencion = 'Clínica veterinaria' | 'Peluquería' | 'Guardería'

export const TIPOS_ATENCION: TipoAtencion[] = ['Clínica veterinaria', 'Peluquería', 'Guardería']
