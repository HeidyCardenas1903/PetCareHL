/** Los dos perfiles de la aplicación. */
export type Rol = 'propietario' | 'proveedor'

/** Cuenta de acceso. Si es proveedor, proveedorId apunta a su perfil profesional. */
export interface Usuario {
  id: string
  rol: Rol
  nombre: string
  correo: string
  /** Sal y resumen de la contraseña. Las cuentas de demostración no tienen: entran con el acceso de demostración. */
  credencial?: Credencial
  proveedorId?: string
}

/** La contraseña nunca se guarda: solo una sal aleatoria y su resumen SHA-256. */
export interface Credencial {
  sal: string
  resumen: string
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
