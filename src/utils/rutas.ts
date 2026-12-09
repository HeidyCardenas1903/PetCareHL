import type { Usuario } from '../types/usuario'

/** Pantalla de inicio de cada perfil después de entrar. */
export function rutaInicio(usuario: Usuario | null): string {
  if (usuario === null) return '/'
  return usuario.rol === 'proveedor' ? '/proveedor/agenda' : '/propietario/perfil'
}
