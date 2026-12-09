const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MINIMO_CONTRASENA = 8

export function esCorreoValido(correo: string): boolean {
  return PATRON_CORREO.test(correo.trim())
}

/** Errores por campo; un objeto vacío significa que todo está bien. */
export type Errores<T extends string> = Partial<Record<T, string>>

export function validarCorreo(correo: string): string | undefined {
  if (correo.trim() === '') return 'Escribe tu correo'
  if (!esCorreoValido(correo)) return 'Escribe un correo válido'
  return undefined
}

export function validarContrasena(contrasena: string): string | undefined {
  if (contrasena === '') return 'Escribe tu contraseña'
  if (contrasena.length < MINIMO_CONTRASENA) return `Utiliza al menos ${MINIMO_CONTRASENA} caracteres`
  return undefined
}

export function obligatorio(valor: string, mensaje: string): string | undefined {
  return valor.trim() === '' ? mensaje : undefined
}

/** Quita las claves con valor undefined. */
export function soloErrores<T extends string>(candidatos: Errores<T>): Errores<T> {
  const resultado: Errores<T> = {}
  for (const clave of Object.keys(candidatos) as T[]) {
    if (candidatos[clave]) resultado[clave] = candidatos[clave]
  }
  return resultado
}
