import { describe, expect, it } from 'vitest'
import { crearCredencial, resumirContrasena, verificarContrasena } from './cifrado'

describe('cifrado de contraseñas', () => {
  it('el resumen es determinista para la misma sal y no contiene la contraseña', async () => {
    const a = await resumirContrasena('mi-clave-segura', 'sal-1')
    expect(a).toBe(await resumirContrasena('mi-clave-segura', 'sal-1'))
    expect(a).toMatch(/^[0-9a-f]{64}$/)
    expect(a).not.toContain('mi-clave-segura')
  })

  it('cambia si cambia la sal', async () => {
    expect(await resumirContrasena('x', 'sal-1')).not.toBe(await resumirContrasena('x', 'sal-2'))
  })

  it('crea una credencial con sal aleatoria y la verifica', async () => {
    const credencial = await crearCredencial('12345678')
    expect(credencial.sal).not.toBe((await crearCredencial('12345678')).sal)
    expect(await verificarContrasena('12345678', credencial)).toBe(true)
    expect(await verificarContrasena('otra', credencial)).toBe(false)
  })

  it('una cuenta sin credencial nunca acepta contraseña', async () => {
    expect(await verificarContrasena('lo-que-sea', undefined)).toBe(false)
  })
})
