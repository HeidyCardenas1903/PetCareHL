/**
 * Contraseñas: nunca se guardan en claro. Se guarda una sal aleatoria y el resumen
 * SHA-256 de «sal:contraseña», calculado con la Web Crypto API del navegador.
 * En un backend real esto lo haría el servidor con un algoritmo lento (bcrypt o argon2).
 */
import type { Credencial } from '../types/usuario'

function aHexadecimal(bufer: ArrayBuffer): string {
  return Array.from(new Uint8Array(bufer), (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function resumirContrasena(contrasena: string, sal: string): Promise<string> {
  const datos = new TextEncoder().encode(`${sal}:${contrasena}`)
  return aHexadecimal(await crypto.subtle.digest('SHA-256', datos))
}

export async function crearCredencial(contrasena: string): Promise<Credencial> {
  const sal = crypto.randomUUID()
  return { sal, resumen: await resumirContrasena(contrasena, sal) }
}

export async function verificarContrasena(contrasena: string, credencial: Credencial | undefined): Promise<boolean> {
  if (!credencial) return false // las cuentas de demostración solo entran con el acceso de demostración
  return (await resumirContrasena(contrasena, credencial.sal)) === credencial.resumen
}
